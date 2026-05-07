import { NextResponse } from "next/server";
import { pinToAddress } from "india-pincode-finder";

/** Public postal API — pattern: https://api.postalpincode.in/postoffice/{location} */
const POSTAL_API_BASE = "https://api.postalpincode.in/postoffice";

type LocationSearchItem = {
  name: string;
  district: string;
  state: string;
  pincode: string;
  coordinates: { latitude: number; longitude: number };
};

type PostalPostOffice = {
  Name?: string;
  District?: string;
  State?: string;
  Pincode?: string;
};

const NOMINATIM_USER_AGENT =
  "india-pincode-finder/1.0 (https://github.com; pincode location search)";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Nominatim usage policy: ~1 request / second for unauthenticated use. */
const NOMINATIM_GAP_MS = 1100;

async function geocodeSearchQuery(searchQuery: string) {
  const geoRes = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      searchQuery
    )}&format=json&limit=1`,
    {
      headers: {
        "User-Agent": NOMINATIM_USER_AGENT,
      },
    }
  );
  const geoData = await geoRes.json();
  if (!geoData?.length) return null;
  return {
    latitude: Number(geoData[0].lat),
    longitude: Number(geoData[0].lon),
  };
}

/**
 * Geocode Indian post offices reliably using the 6-digit pincode.
 * Parallel Nominatim calls often fail (429 / empty); sequential + delay fixes this.
 */
async function geocodeIndiaPincode(pincodeRaw: string) {
  const pincode = String(pincodeRaw).replace(/\D/g, "");
  if (pincode.length !== 6) return null;

  const attempts = [
    `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(
      pincode
    )}&countrycodes=in&format=json&limit=1`,
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      `${pincode}, India`
    )}&format=json&limit=1`,
  ];

  for (let i = 0; i < attempts.length; i++) {
    if (i > 0) await sleep(NOMINATIM_GAP_MS);
    const geoRes = await fetch(attempts[i], {
      headers: { "User-Agent": NOMINATIM_USER_AGENT },
    });
    if (!geoRes.ok) continue;
    const geoData = await geoRes.json();
    if (geoData?.length) {
      return {
        latitude: Number(geoData[0].lat),
        longitude: Number(geoData[0].lon),
      };
    }
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const { pincode, location } = await req.json();

    if (location?.trim()) {
      const locationName = String(location).trim();
      const postalUrl = `${POSTAL_API_BASE}/${encodeURIComponent(locationName)}`;

      const postalRes = await fetch(postalUrl, {
        headers: { Accept: "application/json" },
      });

      if (!postalRes.ok) {
        return NextResponse.json(
          {
            success: false,
            error: `Postal API error (${postalRes.status})`,
            sourceUrl: postalUrl,
            locations: [] as LocationSearchItem[],
          },
          { status: 200 }
        );
      }

      const postalData = await postalRes.json();
      const first = Array.isArray(postalData) ? postalData[0] : postalData;

      if (first?.Status !== "Success" || !Array.isArray(first?.PostOffice)) {
        return NextResponse.json(
          {
            success: false,
            error: "No post offices found for this location",
            sourceUrl: postalUrl,
            locations: [] as LocationSearchItem[],
          },
          { status: 200 }
        );
      }

      const postOffices = first.PostOffice as PostalPostOffice[];
      const seen = new Set<string>();
      const uniquePincodes: string[] = [];
      for (const po of postOffices) {
        const pc = String(po.Pincode ?? "").replace(/\D/g, "");
        if (pc.length === 6 && !seen.has(pc)) {
          seen.add(pc);
          uniquePincodes.push(pc);
        }
      }

      /** Cap so Nominatim (1 req / ~1.1s) stays within typical serverless timeouts */
      const maxPincodes = 9;
      const toResolve = uniquePincodes.slice(0, maxPincodes);

      const pincodeToCoords = new Map<
        string,
        { latitude: number; longitude: number }
      >();

      for (let i = 0; i < toResolve.length; i++) {
        if (i > 0) await sleep(NOMINATIM_GAP_MS);
        const coords = await geocodeIndiaPincode(toResolve[i]);
        if (coords) pincodeToCoords.set(toResolve[i], coords);
      }

      const locations: LocationSearchItem[] = [];
      for (const po of postOffices) {
        const pc = String(po.Pincode ?? "").replace(/\D/g, "");
        if (pc.length !== 6) continue;
        const coords = pincodeToCoords.get(pc);
        if (!coords) continue;
        locations.push({
          name: String(po.Name ?? ""),
          district: String(po.District ?? ""),
          state: String(po.State ?? ""),
          pincode: pc,
          coordinates: coords,
        });
      }

      if (!locations.length) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Found post offices, but could not resolve coordinates from pincodes. Try again in a moment.",
            sourceUrl: postalUrl,
            locations: [] as LocationSearchItem[],
          },
          { status: 200 }
        );
      }

      return NextResponse.json({
        success: true,
        query: locationName,
        sourceUrl: postalUrl,
        total: locations.length,
        locations,
      });
    }

    if (!pincode) {
      return NextResponse.json(
        { error: "Pincode or location is required" },
        { status: 400 }
      );
    }

    const address = pinToAddress(Number(pincode));

    if (!address) {
      return NextResponse.json({ error: "Invalid pincode" }, { status: 404 });
    }

    const searchQuery = `${address.block}, ${address.district}, ${address.state}, India`;
    const coordinates = await geocodeSearchQuery(searchQuery);
    if (!coordinates) {
      return NextResponse.json({ error: "Location not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      address,
      coordinates,
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
