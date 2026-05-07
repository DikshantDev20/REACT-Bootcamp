import { NextResponse } from "next/server";

/**
 * Fingerprint-style geo response (matches format used for default user location).
 * GET /api/geo uses the request IP to return location in this shape.
 */
export type GeoFingerprintResponse = {
  country: { isoCode: string; name: string };
  city: { name: string };
  continent: { code: string; name: string };
  subdivisions: Array<{ isoCode: string; name: string }>;
  location: {
    latitude: number;
    longitude: number;
    timeZone: string;
    accuracyRadius: number;
  };
  postal: { code: string };
};

export async function GET(req: Request) {
  try {
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : req.headers.get("x-real-ip") ?? null;

    const url = ip && ip !== "unknown" ? `https://ipapi.co/${ip}/json/` : "https://ipapi.co/json/";
    const res = await fetch(url, { next: { revalidate: 3600 } });
    const data = await res.json();

    if (data.error || !data.latitude || !data.longitude) {
      return NextResponse.json({ error: "Location not found" }, { status: 404 });
    }

    const payload: GeoFingerprintResponse = {
      country: {
        isoCode: data.country_code ?? "IN",
        name: data.country_name ?? "India",
      },
      city: {
        name: data.city ?? data.region ?? "",
      },
      continent: {
        code: data.continent_code ?? "AS",
        name: data.continent_code === "AS" ? "Asia" : data.continent_code ?? "Asia",
      },
      subdivisions: data.region
        ? [{ isoCode: data.region_code ?? data.region ?? "", name: data.region ?? "" }]
        : [],
      location: {
        latitude: data.latitude,
        longitude: data.longitude,
        timeZone: data.timezone ?? "Asia/Kolkata",
        accuracyRadius: 0,
      },
      postal: {
        code: data.postal ?? "",
      },
    };

    return NextResponse.json(payload);
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
