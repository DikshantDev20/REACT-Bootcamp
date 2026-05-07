import { animalIcons } from "@/data/animals-data";
import { buildingIcons } from "@/data/building-data";
import { socialMediaIcons } from "@/data/social-media-data";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background px-4 py-10 sm:px-6 md:px-10">
      <div className="max-w-7xl mx-auto space-y-10">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Building Icons</h2>
          <div
            className="
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-6
            gap-6 md:gap-8 lg:gap-10
            place-items-center
          "
          >
            {buildingIcons.map((Icon, index) => (
              <div
                key={index}
                className="
                flex items-center justify-center
                w-full h-20 sm:h-24 md:h-28
                rounded-xl
                bg-muted/40
                hover:bg-muted/60
                transition-all duration-200
                hover:scale-105
              "
              >
                {Icon}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Animals Icons</h2>
          <div
            className="
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-6
            gap-6 md:gap-8 lg:gap-10
            place-items-center
          "
          >
            {animalIcons.map((Icon, index) => (
              <div
                key={index}
                className="
                flex items-center justify-center
                w-full h-20 sm:h-24 md:h-28
                rounded-xl
                bg-muted/40
                hover:bg-muted/60
                transition-all duration-200
                hover:scale-105
              "
              >
                {Icon}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Social Media Icons</h2>
          <div
            className="
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-6
            gap-6 md:gap-8 lg:gap-10
            place-items-center
          "
          >
            {socialMediaIcons.map((Icon, index) => (
              <div
                key={index}
                className="
                  flex items-center justify-center
                  w-full h-20 sm:h-24 md:h-28
                  rounded-xl
                  bg-muted/40
                  hover:bg-muted/60
                  transition-all duration-200
                  hover:scale-105
                "
              >
                {Icon}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
