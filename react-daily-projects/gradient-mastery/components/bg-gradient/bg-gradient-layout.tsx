'use client'

import { useCallback, useState } from 'react'
import { Check, Copy, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { BuildYourOwnModal } from '@/components/shared/build-your-own-modal'

const CARD_COUNTS = [20, 40, 60, 80, 100] as const

type GradientItem = {
  gradient: string
  css: string
  tailwind: string
}

function getHexColorCode() {
  const rgb = 255 * 255 * 255
  const random = Math.random() * rgb
  const int = Math.floor(random)
  const hexCode = int.toString(16)
  const colorHex = hexCode.padStart(6, '0')
  return `#${colorHex}`
}

function buildGradients(count: number, typeValue: string): GradientItem[] {
  const items: GradientItem[] = []
  const isRadial = typeValue === 'Radial'

  for (let i = 0; i < count; i++) {
    const color1 = getHexColorCode()
    const color2 = getHexColorCode()
    const degree = Math.floor(Math.random() * 360)
    const degreeString = `${degree}deg`

    const gradientValue = isRadial
      ? `radial-gradient(circle, ${color1}, ${color2})`
      : `linear-gradient(${degreeString}, ${color1}, ${color2})`

    const cssValue = `background: ${gradientValue};`
    const tailwindValue = isRadial
      ? `bg-[radial-gradient(circle,${color1},${color2})]`
      : `bg-[linear-gradient(${degreeString},${color1},${color2})]`

    items.push({
      gradient: gradientValue,
      css: cssValue,
      tailwind: tailwindValue,
    })
  }
  return items
}

function BgGradientCard({
  item,
  srNo,
  index,
  typeLabel,
  onPreview,
}: {
  item: GradientItem
  srNo: number
  index: number
  typeLabel: string
  onPreview: (gradient: string) => void
}) {
  const [copiedCss, setCopiedCss] = useState(false)
  const [copiedTailwind, setCopiedTailwind] = useState(false)

  const handleCopyCss = async () => {
    await navigator.clipboard.writeText(item.css)
    setCopiedCss(true)
    setTimeout(() => setCopiedCss(false), 1800)
    toast.success('Vanilla CSS copied to clipboard')
  }

  const handleCopyTailwind = async () => {
    await navigator.clipboard.writeText(item.tailwind)
    setCopiedTailwind(true)
    setTimeout(() => setCopiedTailwind(false), 1800)
    toast.success('Tailwind CSS copied to clipboard')
  }

  return (
    <div
      className="animate-gradient-card-in opacity-0 h-full flex flex-col rounded-2xl border border-black/10 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-sm hover:shadow-md dark:hover:shadow-neutral-800/40 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 overflow-hidden"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Header — number left (ThemeCard pattern) */}
      <div className="px-4 pt-4 pb-3 border-b border-black/5 dark:border-neutral-800 shrink-0">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 text-[11px] font-mono font-bold tabular-nums text-black/25 dark:text-neutral-500 shrink-0">
            {String(srNo).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-black dark:text-white leading-snug">
              Gradient {String(srNo).padStart(2, '0')}
            </h3>
            <p className="mt-0.5 text-[11px] text-black/45 dark:text-neutral-400 leading-relaxed">
              {typeLabel} background gradient.
            </p>
          </div>
        </div>
      </div>

      {/* Preview area — fixed min height like ThemeCard */}
      <div
        className="flex-1 flex items-center justify-center py-10 px-4 bg-black/2 dark:bg-neutral-900/50 min-h-[160px] relative overflow-hidden w-full"
        style={{ background: item.gradient }}
      >
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      {/* Footer — Preview left, copy buttons right, one row */}
      <div className="px-4 py-3 border-t border-black/5 dark:border-neutral-800 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            onPreview(item.gradient)
            toast.success('Preview applied to section')
          }}
          className="flex items-center justify-center h-8 px-3 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-medium motion-safe:transition-colors motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Preview
        </button>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleCopyCss}
            title="Copy Vanilla CSS"
            className="flex items-center justify-center h-7 w-7 rounded-md border border-black/10 dark:border-neutral-600 bg-black/5 dark:bg-white/5 text-black/50 dark:text-white/60 hover:text-black dark:hover:text-white hover:bg-black/10 dark:hover:bg-white/10 motion-safe:transition-colors"
          >
            {copiedCss ? (
              <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={handleCopyTailwind}
            title="Copy Tailwind CSS"
            className="flex items-center justify-center h-7 w-7 rounded-md border border-black/10 dark:border-neutral-600 bg-black/5 dark:bg-white/5 text-black/50 dark:text-white/60 hover:text-black dark:hover:text-white hover:bg-black/10 dark:hover:bg-white/10 motion-safe:transition-colors"
          >
            {copiedTailwind ? (
              <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function BgGradientLayout() {
  const [selectedCount, setSelectedCount] = useState<string>('20')
  const [typeValue, setTypeValue] = useState('Linear')
  const [gradients, setGradients] = useState<GradientItem[]>(() =>
    buildGradients(20, 'Linear'),
  )
  const [previewGradient, setPreviewGradient] = useState<string | null>(null)
  const [builderOpen, setBuilderOpen] = useState(false)
  const [generatedTypeLabel, setGeneratedTypeLabel] = useState('Linear')

  const generateGradient = useCallback(() => {
    const n = Number.parseInt(selectedCount, 10)
    setGradients(buildGradients(n, typeValue))
    setGeneratedTypeLabel(typeValue === 'Radial' ? 'Radial' : 'Linear')
  }, [selectedCount, typeValue])

  return (
    <section
      className="min-h-screen w-full py-10 motion-safe:transition-[background] motion-safe:duration-300"
      style={previewGradient ? { background: previewGradient } : undefined}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card dark:bg-neutral-950 p-4 sm:p-5 shadow-sm dark:shadow-neutral-900/50">
          <div className="flex-1">
            <h2 className="text-base font-semibold text-foreground tracking-tight">
              Background gradient generator
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Choose card count and type, then click Generate.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Select value={selectedCount} onValueChange={setSelectedCount}>
              <SelectTrigger className="w-[100px] h-9 rounded-lg border border-input bg-background text-foreground">
                <SelectValue placeholder="Count" />
              </SelectTrigger>
              <SelectContent>
                {CARD_COUNTS.map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={typeValue} onValueChange={setTypeValue}>
              <SelectTrigger className="w-[120px] h-9 rounded-lg border border-input bg-background text-foreground">
                <SelectValue placeholder="Linear" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Linear">Linear</SelectItem>
                <SelectItem value="Radial">Radial</SelectItem>
              </SelectContent>
            </Select>
            <button
              type="button"
              onClick={generateGradient}
              className="h-9 px-4 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 motion-safe:transition-colors motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Generate
            </button>
            <button
              type="button"
              onClick={() => setBuilderOpen(true)}
              className="flex items-center gap-1.5 h-9 px-4 rounded-lg border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground font-medium motion-safe:transition-colors motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-sm cursor-pointer"
            >
              <Wand2 className="w-4 h-4" />
              Build your own
            </button>
          </div>
        </div>
        <BuildYourOwnModal open={builderOpen} onOpenChange={setBuilderOpen} variant="bg" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {gradients.map((item, index) => (
            <BgGradientCard
              key={`${index}-${item.gradient}`}
              item={item}
              srNo={index + 1}
              index={index}
              typeLabel={generatedTypeLabel}
              onPreview={setPreviewGradient}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
