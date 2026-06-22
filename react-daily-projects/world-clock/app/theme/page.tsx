// 'use client'

// import { AnimatedThemeTransition } from "@/components/ui/animted-them-transition"

// export default function ThemePage(){
//     return(
//         <>
//         <section className="min-h-screen flex items-start justify-center pt-5">
//             {/* <AnimatedThemeTransition variant="circle"/> */}
//             <AnimatedThemeTransition variant="square" fromCenter/>
//             {/* <AnimatedThemeTransition variant="rectangle" duration={600} /> */}
//             {/* <AnimatedThemeTransition variant="triangle" duration={600} /> */}
//             {/* <AnimatedThemeTransition variant="star" duration={600}/> */}
//             {/* <AnimatedThemeTransition variant="hexagon" duration={600} /> */}
//             {/* <AnimatedThemeTransition variant="diamond" duration={600}/> */}
//         </section>
//         </>
//     )
// }


"use client"

import { ThemeProvider } from "@/components/theme-provider"
import { AnimatedThemeTransition, TransitionVariant } from "@/components/ui/animted-them-transition"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
const DURATION = 600

const togglerClassName =
  "size-14 shrink-0 rounded-2xl border border-border/80 bg-background/95 text-foreground shadow-md ring-1 ring-black/5 backdrop-blur-sm transition-all hover:scale-105 hover:border-primary/35 hover:shadow-lg active:scale-95 dark:ring-white/10 [&_svg]:size-6 flex items-center justify-center"

const VARIANTS: {
  variant: TransitionVariant
  title: string
  description: string
  detail: string
}[] = [
  {
    variant: "circle",
    title: "Circle",
    description: "Radial clip grows outward from the origin.",
    detail: "Circular mask; the smoothest, most neutral option.",
  },
  {
    variant: "square",
    title: "Square",
    description: "A square region expands to cover the viewport.",
    detail: "Crisp corners; reads clearly in minimal layouts.",
  },
  {
    variant: "rectangle",
    title: "Rectangle",
    description: "Wide rectangular wipe—strong horizontal motion.",
    detail: "Feels cinematic when the mask is wider than tall.",
  },
  {
    variant: "triangle",
    title: "Triangle",
    description: "Three-point polygon scales from the origin.",
    detail: "Distinctive geometry; noticeable directionality.",
  },
  {
    variant: "diamond",
    title: "Diamond",
    description: "Diamond-shaped clip rotates the square 45°.",
    detail: "Elegant symmetry; pairs well with centered UIs.",
  },
  {
    variant: "hexagon",
    title: "Hexagon",
    description: "Six-sided mask expands evenly around the point.",
    detail: "Tech-forward look without feeling harsh.",
  },
  {
    variant: "star",
    title: "Star",
    description: "Ten-point star polygon reveals the new theme.",
    detail: "Playful and bold—best when you want emphasis.",
  },
]

export default function ExampleAnimatedThemeTooglerDemo() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-10 md:px-6">
  
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">
            Transition shapes
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            All examples use{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
              fromCenter
            </code>{" "}
            so the wipe originates from the middle of the viewport—click any
            toggle to see that shape.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VARIANTS.map(
            ({ variant, title, description, detail }) => (
              <Card
                key={variant}
                className="group flex h-full min-h-0 flex-col overflow-hidden bg-card/80 shadow-md transition-shadow hover:shadow-xl"
              >
                <CardHeader className="space-y-1 pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg">{title}</CardTitle>
                    <Badge
                      variant="outline"
                      className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                    >
                      {variant}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm leading-snug">
                    {description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex min-h-0 flex-1 flex-col gap-4 pt-0">
                  <div className="flex min-h-[160px] flex-1 flex-col rounded-xl bg-muted/25 px-4 py-6">
                    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3">
                      <AnimatedThemeTransition
                        variant={variant}
                        duration={DURATION}
                        fromCenter
                        className={togglerClassName}
                        aria-label={`Toggle theme with ${title.toLowerCase()} transition`}
                      />
                      <span className="text-center text-xs text-muted-foreground">
                        Tap to toggle
                      </span>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {detail}
                  </p>
                </CardContent>
              </Card>
            )
          )}
        </div>
      </section>

      <Separator className="opacity-60" />

      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">
            Where the animation starts
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            The same circle transition with two different origins. Shape and
            duration match; only the focal point changes.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="border-border/60 bg-card/80 shadow-md transition-shadow hover:shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg">From this button</CardTitle>
              <CardDescription>
                <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                  fromCenter=false
                </code>
                —the clip expands from the control you clicked.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-[160px] items-center justify-center rounded-xl border border-dashed border-border/70 bg-muted/25 p-6">
                <AnimatedThemeTransition    
                  variant="circle"
                  duration={DURATION}
                  className={togglerClassName}
                  aria-label="Toggle theme; transition from button"
                />
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-card/80 shadow-md transition-shadow hover:shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg">From viewport center</CardTitle>
              <CardDescription>
                <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                  fromCenter
                </code>
                —the mask always radiates from the middle of the screen.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-[160px] items-center justify-center rounded-xl bg-muted/25 p-6">
                <AnimatedThemeTransition    
                  variant="circle"
                  duration={DURATION}
                  fromCenter
                  className={togglerClassName}
                  aria-label="Toggle theme; transition from screen center"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
