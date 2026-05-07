"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { flushSync } from "react-dom"

import { cn } from "@/lib/utils"

export type TransitionVariant =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "hexagon"
  | "rectangle"
  | "star"

interface AnimatedThemeTogglerProps extends React.ComponentPropsWithoutRef<"button"> {
  duration?: number
  variant?: TransitionVariant
  /** When true, the transition expands from the center of the screen (50vw, 50vh)
   *  instead of the button's own center. */
  fromCenter?: boolean
}

// Normalized unit-scale polygon points centered at origin.
// Each shape expands from the button click point outward.
const SHAPE_POINTS: Record<
  Exclude<TransitionVariant, "circle">,
  { points: [number, number][]; scaleFactor: number }
> = {
  // Square: half-side = 1. Inscribed circle radius = 1.
  // To cover full viewport: scale = maxRadius (since maxRadius >= maxX, maxY individually).
  square: {
    points: [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ],
    scaleFactor: 1.05,
  },

  // Rectangle: half-width = 2, half-height = 1.
  // scale = maxRadius ensures: half-height = maxRadius >= maxY, half-width = 2*maxRadius >= maxX.
  rectangle: {
    points: [
      [-2, -1],
      [2, -1],
      [2, 1],
      [-2, 1],
    ],
    scaleFactor: 1.05,
  },

  // Equilateral triangle, circumradius = 1, inradius = 0.5.
  // To guarantee the shape covers the farthest corner: scale = maxRadius / inradius = maxRadius * 2.
  triangle: {
    points: [
      [0, -1],
      [0.866, 0.5],
      [-0.866, 0.5],
    ],
    scaleFactor: 2.2,
  },

  // Diamond (rotated square): |x| + |y| <= 1, inscribed circle radius = 1/√2 ≈ 0.707.
  // To cover: scale = maxRadius / (1/√2) = maxRadius * √2 ≈ 1.414.
  diamond: {
    points: [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ],
    scaleFactor: 1.5,
  },

  // Regular hexagon, pointy-top: circumradius = 1, inradius = √3/2 ≈ 0.866.
  // To cover: scale = maxRadius / 0.866 ≈ maxRadius * 1.155.
  hexagon: {
    points: [
      [0, -1],
      [0.866, -0.5],
      [0.866, 0.5],
      [0, 1],
      [-0.866, 0.5],
      [-0.866, -0.5],
    ],
    scaleFactor: 1.2,
  },

  // 5-pointed star: outer radius = 1, inner radius = 0.382 (golden ratio).
  // Minimum coverage direction passes through inner points: scale = maxRadius / 0.382 ≈ 2.618.
  // Vertices interleaved: outer, inner, outer, inner ... (10 total), starting from top.
  star: {
    points: [
      [0, -1], // outer top
      [0.224, -0.309], // inner upper-right
      [0.951, -0.309], // outer right
      [0.363, 0.118], // inner lower-right
      [0.588, 0.809], // outer bottom-right
      [0, 0.382], // inner bottom
      [-0.588, 0.809], // outer bottom-left
      [-0.363, 0.118], // inner lower-left
      [-0.951, -0.309], // outer left
      [-0.224, -0.309], // inner upper-left
    ],
    scaleFactor: 2.8,
  },
}

function buildClipPaths(
  variant: TransitionVariant,
  x: number,
  y: number,
  maxRadius: number
): [string, string] {
  if (variant === "circle") {
    return [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${maxRadius}px at ${x}px ${y}px)`,
    ]
  }

  const { points, scaleFactor } = SHAPE_POINTS[variant]
  const scale = maxRadius * scaleFactor

  // Start: all polygon points collapsed to the button center
  const startPolygon = points.map(() => `${x}px ${y}px`).join(", ")
  // End: each point scaled outward from button center
  const endPolygon = points
    .map(
      ([nx, ny]) =>
        `${(x + nx * scale).toFixed(2)}px ${(y + ny * scale).toFixed(2)}px`
    )
    .join(", ")

  return [`polygon(${startPolygon})`, `polygon(${endPolygon})`]
}

export const AnimatedThemeTransition = ({
  className,
  duration = 400,
  variant = "circle",
  fromCenter = false,
  ...props
}: AnimatedThemeTogglerProps) => {
  const [isDark, setIsDark] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"))
    }

    updateTheme()

    const observer = new MutationObserver(updateTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = useCallback(() => {
    const button = buttonRef.current
    if (!button) return

    const viewportWidth = window.visualViewport?.width ?? window.innerWidth
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight

    // When fromCenter is true, the animation radiates from the screen centre (50vw / 50vh).
    // Otherwise it radiates from the button's own centre.
    let x: number
    let y: number
    if (fromCenter) {
      x = viewportWidth / 2
      y = viewportHeight / 2
    } else {
      const { top, left, width, height } = button.getBoundingClientRect()
      x = left + width / 2
      y = top + height / 2
    }

    const maxRadius = Math.hypot(
      Math.max(x, viewportWidth - x),
      Math.max(y, viewportHeight - y)
    )

    const applyTheme = () => {
      const newTheme = !isDark
      setIsDark(newTheme)
      document.documentElement.classList.toggle("dark")
      localStorage.setItem("theme", newTheme ? "dark" : "light")
    }

    if (typeof document.startViewTransition !== "function") {
      applyTheme()
      return
    }

    const [clipStart, clipEnd] = buildClipPaths(variant, x, y, maxRadius)

    const transition = document.startViewTransition(() => {
      flushSync(applyTheme)
    })

    const ready = transition?.ready
    if (ready && typeof ready.then === "function") {
      ready.then(() => {
        document.documentElement.animate(
          { clipPath: [clipStart, clipEnd] },
          {
            duration,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      })
    }
  }, [isDark, duration, variant, fromCenter])

  return (
    <button
      type="button"
      ref={buttonRef}
      onClick={toggleTheme}
      className={cn(className)}
      {...props}
    >
      {isDark ? <Sun /> : <Moon />}
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}
