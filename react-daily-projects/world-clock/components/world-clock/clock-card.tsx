"use client";

import WidgetDemo from "@/components/ui/widget-demo";

type Props = {
  country: string;
  timezone: string;
};

export default function ClockCard({ country, timezone }: Props) {
  return (
    <WidgetDemo country={country} timezone={timezone} />
  );
}