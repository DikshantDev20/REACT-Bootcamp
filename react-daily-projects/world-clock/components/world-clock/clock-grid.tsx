"use client";

import React, { useState } from "react";
import { WORLD_TIMEZONES } from "@/data/data";
import type { CountryTimezone } from "@/data/data";
import TimezoneCombobox from "./timezone-combobox";
import ClockCard from "./clock-card";

const defaultSelection: CountryTimezone =
  WORLD_TIMEZONES.find((c) => c.country === "Peru") ?? WORLD_TIMEZONES[0];

export default function ClockGrid() {
  const [selected, setSelected] = useState<CountryTimezone>(defaultSelection);

  return (
    <div className="flex w-full flex-col items-center gap-10">
      <div className="w-full max-w-md px-2">
        <TimezoneCombobox value={selected} onChange={setSelected} />
      </div>

      <div className="flex w-full justify-center px-4">
        <ClockCard country={selected.country} timezone={selected.timezone} />
      </div>
    </div>
  );
}
