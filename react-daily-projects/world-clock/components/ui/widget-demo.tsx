"use client";

import * as React from "react";
import { Widget, WidgetContent } from "@/components/ui/widget";
import { getTimePartsInTimezone } from "@/lib/time";

type WidgetDemoProps = {
  country: string;
  timezone: string;
};

export default function WidgetDemo({ country, timezone }: WidgetDemoProps) {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const { hour: hour24, minute: minutes, second: seconds } =
    getTimePartsInTimezone(time, timezone);
  const hours = hour24 % 12;

  const hoursDegrees = ((hours + minutes / 60) / 12) * 360;
  const minutesDegrees = ((minutes + seconds / 60) / 60) * 360;
  const secondsDegrees = (seconds / 60) * 360;
  const formattedTime = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(time);

  return (
    <Widget className="h-[19rem] w-full overflow-hidden p-4">
      <div className="w-full space-y-1">
        <h3 className="text-sm font-semibold">{country}</h3>
        <p className="text-xs text-gray-500">{timezone}</p>
      </div>
      <WidgetContent className="my-4 w-full">
        <div className="relative size-[120px]">
        {[...Array(12)].map((_, i) => {
          const hour = i + 1;
          const angle = (hour / 12) * 360;
          const radians = (angle * Math.PI) / 180;
          const x = Math.sin(radians) * 50;
          const y = -Math.cos(radians) * 50;
          return (
            <div
              key={hour}
              className="absolute left-1/2 top-1/2 text-sm font-semibold text-gray-800 dark:text-gray-200"
              style={{
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
              }}
            >
              {hour}
            </div>
          );
        })}
        <div className="absolute left-1/2 top-1/2 size-[88px] -translate-x-1/2 -translate-y-1/2">
          <div
            className="absolute bottom-1/2 left-1/2 h-12 w-1 origin-bottom rounded-full bg-gray-800 dark:bg-gray-200"
            style={{
              transform: `translateX(-50%) rotate(${hoursDegrees}deg)`,
            }}
          />
          <div
            className="absolute bottom-1/2 left-1/2 h-12 w-1 origin-bottom rounded-full bg-gray-600 dark:bg-gray-400"
            style={{
              transform: `translateX(-50%) rotate(${minutesDegrees}deg)`,
            }}
          />
          <div
            className="absolute bottom-1/2 left-1/2 h-12 w-0.5 origin-bottom rounded-full bg-red-500"
            style={{
              transform: `translateX(-50%) rotate(${secondsDegrees}deg)`,
            }}
          />
          <div className="absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-800 dark:bg-gray-200" />
        </div>
        </div>
      </WidgetContent>
      <div className="mt-2 w-full text-center text-lg font-bold">{formattedTime}</div>
    </Widget>
  );
}
