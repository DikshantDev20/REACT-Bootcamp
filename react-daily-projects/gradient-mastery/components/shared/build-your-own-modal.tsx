'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, Copy, Minus, Plus, X } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

// ─── Types ────────────────────────────────────────────────────────────────────

type GradientType = 'linear' | 'radial' | 'conic' | 'repeating'

type ColorStop = {
  id: number
  color: string
  position: number
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** 'bg' | 'button' | 'text' — controls what the preview shows */
  variant: 'bg' | 'button' | 'text'
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

let _idCounter = 0
function nextId() {
  return ++_idCounter
}

const DIRECTIONS = [
  { label: '↑ Top', angle: 0 },
  { label: '↗ TR', angle: 45 },
  { label: '→ Right', angle: 90 },
  { label: '↘ BR', angle: 135 },
  { label: '↓ Bottom', angle: 180 },
  { label: '↙ BL', angle: 225 },
  { label: '← Left', angle: 270 },
  { label: '↖ TL', angle: 315 },
]

function buildGradientString(
  type: GradientType,
  angle: number,
  radialShape: string,
  radialX: number,
  radialY: number,
  conicAngle: number,
  conicX: number,
  conicY: number,
  stops: ColorStop[],
): string {
  const stopsStr = stops
    .map((s) => `${s.color} ${s.position}%`)
    .join(', ')

  switch (type) {
    case 'linear':
      return `linear-gradient(${angle}deg, ${stopsStr})`
    case 'radial':
      return `radial-gradient(${radialShape} at ${radialX}% ${radialY}%, ${stopsStr})`
    case 'conic':
      return `conic-gradient(from ${conicAngle}deg at ${conicX}% ${conicY}%, ${stopsStr})`
    case 'repeating':
      return `repeating-linear-gradient(${angle}deg, ${stopsStr})`
  }
}

function buildCss(gradient: string): string {
  return `background: ${gradient};`
}

function buildTailwind(gradient: string): string {
  const compact = gradient.replace(/\s*,\s*/g, ',').replace(/\s+/g, ' ')
  return `bg-[${compact}]`
}

// ─── Component ────────────────────────────────────────────────────────────────

export function BuildYourOwnModal({ open, onOpenChange, variant }: Props) {
  const [type, setType] = useState<GradientType>('linear')
  const [angle, setAngle] = useState(90)
  const [radialShape, setRadialShape] = useState('circle')
  const [radialX, setRadialX] = useState(50)
  const [radialY, setRadialY] = useState(50)
  const [conicAngle, setConicAngle] = useState(0)
  const [conicX, setConicX] = useState(50)
  const [conicY, setConicY] = useState(50)
  const [stops, setStops] = useState<ColorStop[]>([
    { id: nextId(), color: '#6366f1', position: 0 },
    { id: nextId(), color: '#ec4899', position: 100 },
  ])
  const [copiedCss, setCopiedCss] = useState(false)
  const [copiedTailwind, setCopiedTailwind] = useState(false)

  const gradient = buildGradientString(
    type, angle, radialShape, radialX, radialY, conicAngle, conicX, conicY, stops,
  )
  const cssValue = buildCss(gradient)
  const tailwindValue = buildTailwind(gradient)

  const addStop = () => {
    if (stops.length >= 6) return
    const mid = Math.round((stops[stops.length - 1].position + stops[stops.length - 2].position) / 2)
    setStops((s) => [...s, { id: nextId(), color: '#a855f7', position: mid }])
  }

  const removeStop = (id: number) => {
    if (stops.length <= 2) return
    setStops((s) => s.filter((stop) => stop.id !== id))
  }

  const updateStop = (id: number, patch: Partial<Omit<ColorStop, 'id'>>) => {
    setStops((s) => s.map((stop) => (stop.id === id ? { ...stop, ...patch } : stop)))
  }

  const handleCopyCss = async () => {
    await navigator.clipboard.writeText(cssValue)
    setCopiedCss(true)
    setTimeout(() => setCopiedCss(false), 1800)
    toast.success('Vanilla CSS copied to clipboard')
  }

  const handleCopyTailwind = async () => {
    await navigator.clipboard.writeText(tailwindValue)
    setCopiedTailwind(true)
    setTimeout(() => setCopiedTailwind(false), 1800)
    toast.success('Tailwind CSS copied to clipboard')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[92vw] w-[92vw] sm:max-w-[80vw] sm:w-[80vw] max-h-[90vh] h-[90vh] flex flex-col p-0 gap-0 overflow-hidden"
        showCloseButton
      >
        <DialogHeader className="px-6 pt-5 pb-4 border-b border-border shrink-0">
          <DialogTitle>Build your own gradient</DialogTitle>
        </DialogHeader>

        <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
          {/* ── Left: controls ── */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 min-w-0">

            {/* Gradient type */}
            <section>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                Gradient type
              </p>
              <div className="grid grid-cols-4 gap-2">
                {(['linear', 'radial', 'conic', 'repeating'] as GradientType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`h-10 rounded-lg border text-xs font-medium motion-safe:transition-colors motion-safe:duration-150 capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      type === t
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-muted/40 border-border text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </section>

            {/* Linear / Repeating: direction + angle */}
            {(type === 'linear' || type === 'repeating') && (
              <section>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                  Direction
                </p>
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {DIRECTIONS.map((d) => (
                    <button
                      key={d.angle}
                      type="button"
                      onClick={() => setAngle(d.angle)}
                      className={`h-9 rounded-lg border text-xs font-medium motion-safe:transition-colors motion-safe:duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        angle === d.angle
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-muted/40 border-border text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Angle</span>
                    <span className="font-mono tabular-nums">{angle}°</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>0°</span><span>90°</span><span>180°</span><span>270°</span><span>360°</span>
                  </div>
                </div>
              </section>
            )}

            {/* Radial: shape + position */}
            {type === 'radial' && (
              <section className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Shape & position
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {['circle', 'ellipse'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRadialShape(s)}
                      className={`h-9 rounded-lg border text-xs font-medium capitalize motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        radialShape === s
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-muted/40 border-border text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>X position</span><span className="font-mono">{radialX}%</span>
                    </div>
                    <input type="range" min={0} max={100} value={radialX}
                      onChange={(e) => setRadialX(Number(e.target.value))}
                      className="w-full accent-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Y position</span><span className="font-mono">{radialY}%</span>
                    </div>
                    <input type="range" min={0} max={100} value={radialY}
                      onChange={(e) => setRadialY(Number(e.target.value))}
                      className="w-full accent-primary" />
                  </div>
                </div>
              </section>
            )}

            {/* Conic: start angle + position */}
            {type === 'conic' && (
              <section className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Start angle & position
                </p>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Start angle</span><span className="font-mono">{conicAngle}°</span>
                  </div>
                  <input type="range" min={0} max={360} value={conicAngle}
                    onChange={(e) => setConicAngle(Number(e.target.value))}
                    className="w-full accent-primary" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>X</span><span className="font-mono">{conicX}%</span>
                    </div>
                    <input type="range" min={0} max={100} value={conicX}
                      onChange={(e) => setConicX(Number(e.target.value))}
                      className="w-full accent-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Y</span><span className="font-mono">{conicY}%</span>
                    </div>
                    <input type="range" min={0} max={100} value={conicY}
                      onChange={(e) => setConicY(Number(e.target.value))}
                      className="w-full accent-primary" />
                  </div>
                </div>
              </section>
            )}

            {/* Color stops */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Color stops
                </p>
                <button
                  type="button"
                  onClick={addStop}
                  disabled={stops.length >= 6}
                  className="flex items-center gap-1.5 h-7 px-2.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Plus className="w-3 h-3" /> Add stop
                </button>
              </div>
              <div className="space-y-3">
                {stops.map((stop) => (
                  <div key={stop.id} className="flex items-center gap-3">
                    {/* Color picker */}
                    <div className="relative shrink-0">
                      <div
                        className="w-9 h-9 rounded-lg border-2 border-border shadow-sm"
                        style={{ background: stop.color }}
                      />
                      <input
                        type="color"
                        value={stop.color}
                        onChange={(e) => updateStop(stop.id, { color: e.target.value })}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer rounded-lg"
                        title="Pick color"
                      />
                    </div>
                    {/* Position slider */}
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between text-[10px] text-muted-foreground">
                        <span className="font-mono">{stop.color}</span>
                        <span className="font-mono">{stop.position}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={stop.position}
                        onChange={(e) => updateStop(stop.id, { position: Number(e.target.value) })}
                        className="w-full accent-primary"
                      />
                    </div>
                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() => removeStop(stop.id)}
                      disabled={stops.length <= 2}
                      className="shrink-0 flex items-center justify-center w-7 h-7 rounded-lg border border-border text-muted-foreground hover:text-destructive hover:border-destructive/50 disabled:opacity-30 disabled:cursor-not-allowed motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              {/* Color stop strip preview */}
              <div
                className="h-4 w-full rounded-full mt-4 border border-border/60"
                style={{ background: gradient }}
              />
            </section>
          </div>

          {/* ── Right: preview ── */}
          <div className="lg:w-[340px] shrink-0 border-t lg:border-t-0 lg:border-l border-border flex flex-col bg-muted/20 dark:bg-neutral-900/50">
            {/* Live preview */}
            <div className="flex-1 flex items-center justify-center p-6 min-h-[180px]">
              {variant === 'bg' && (
                <div
                  className="w-full h-full min-h-[160px] rounded-2xl shadow-inner"
                  style={{ background: gradient }}
                />
              )}
              {variant === 'button' && (
                <button
                  type="button"
                  className="min-w-[160px] min-h-[52px] rounded-xl font-bold text-base shadow-md motion-safe:transition-[background-position,color] motion-safe:duration-500"
                  style={{
                    background: gradient,
                    backgroundSize: '200% 100%',
                    backgroundPosition: 'left center',
                    color: '#fff',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundPosition = 'right center'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundPosition = 'left center'
                  }}
                >
                  HOVER ME
                </button>
              )}
              {variant === 'text' && (
                <div
                  className="text-5xl font-black text-center leading-tight"
                  style={{
                    background: gradient,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  <span className="block">TEXT</span>
                  <span className="block">GRADIENT</span>
                </div>
              )}
            </div>

            {/* CSS output */}
            <div className="px-5 pb-3 shrink-0 space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                CSS output
              </p>
              <pre className="text-[10px] leading-relaxed font-mono text-foreground/80 bg-muted/60 dark:bg-neutral-900 rounded-xl p-3 overflow-x-auto whitespace-pre-wrap break-all border border-border/60">
                {cssValue}
              </pre>
            </div>

            {/* Copy buttons */}
            <div className="px-5 pb-5 flex gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyCss}
                className="flex-1 flex items-center justify-center gap-2 h-9 rounded-lg border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground motion-safe:transition-colors motion-safe:duration-200 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-xs font-medium"
              >
                {copiedCss ? (
                  <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                Copy CSS
              </button>
              <button
                type="button"
                onClick={handleCopyTailwind}
                className="flex-1 flex items-center justify-center gap-2 h-9 rounded-lg border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground motion-safe:transition-colors motion-safe:duration-200 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-xs font-medium"
              >
                {copiedTailwind ? (
                  <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                Copy Tailwind
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
