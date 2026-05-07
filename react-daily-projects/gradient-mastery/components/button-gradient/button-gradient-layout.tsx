'use client'

import { useEffect, useState } from 'react'
import { Check, Copy, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { BuildYourOwnModal } from '@/components/shared/build-your-own-modal'

type GradientCardData = {
  srNo: number
  title: string
  description: string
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

function buildButtonGradientCards(
  count: number,
  typeValue: string
): GradientCardData[] {
  const colors: GradientCardData[] = []
  const isRadial = typeValue === 'Radial'

  for (let i = 0; i < count; i++) {
    const color1 = getHexColorCode()
    const color2 = getHexColorCode()
    const degree = Math.floor(Math.random() * 360)
    const degreeString = `${degree}deg`

    const gradientValue = isRadial
      ? `radial-gradient(circle, ${color1}, ${color2})`
      : `linear-gradient(${degreeString}, ${color1}, ${color2})`

    const gradientForStyle = isRadial
      ? `radial-gradient(circle, ${color1}, ${color2})`
      : `linear-gradient(${degreeString}, ${color1}, ${color2})`

    const cssBlock = `.btn-grad {
  background: ${gradientForStyle};
  background-size: 200% 100%;
  background-position: left center;
  transition: background-position 0.5s ease, color 0.3s;
}
.btn-grad:hover {
  background-position: right center;
  color: #fff;
  text-decoration: none;
}`

    const tailwindValue = isRadial
      ? `bg-[radial-gradient(circle,${color1},${color2})] bg-[length:200%_100%] bg-left hover:bg-right hover:text-white transition-all duration-300`
      : `bg-[linear-gradient(${degreeString},${color1},${color2})] bg-[length:200%_100%] bg-left hover:bg-right hover:text-white transition-all duration-300`

    colors.push({
      srNo: i + 1,
      title: `Gradient ${String(i + 1).padStart(2, '0')}`,
      description: `${typeValue} gradient with hover effect.`,
      gradient: gradientValue,
      css: cssBlock,
      tailwind: tailwindValue,
    })
  }
  return colors
}

function ButtonGradientCard({ data, index }: { data: GradientCardData; index: number }) {
  const [copiedCss, setCopiedCss] = useState(false)
  const [copiedTailwind, setCopiedTailwind] = useState(false)

  const handleCopyCss = async () => {
    await navigator.clipboard.writeText(data.css)
    setCopiedCss(true)
    setTimeout(() => setCopiedCss(false), 1800)
    toast.success('Vanilla CSS copied to clipboard')
  }

  const handleCopyTailwind = async () => {
    await navigator.clipboard.writeText(data.tailwind)
    setCopiedTailwind(true)
    setTimeout(() => setCopiedTailwind(false), 1800)
    toast.success('Tailwind CSS copied to clipboard')
  }

  return (
    <div
      className="animate-gradient-card-in opacity-0 h-full flex flex-col rounded-2xl border border-black/10 dark:border-neutral-800 bg-card dark:bg-neutral-950 shadow-sm motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-lg dark:shadow-neutral-900/50 dark:hover:shadow-neutral-800/40 overflow-hidden"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Header — same pattern as ThemeCard */}
      <div className="px-4 pt-4 pb-3 border-b border-black/5 dark:border-neutral-800 shrink-0">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 text-[11px] font-mono font-bold tabular-nums text-muted-foreground shrink-0">
            {String(data.srNo).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-foreground leading-snug">
              {data.title}
            </h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground leading-relaxed">
              {data.description}
            </p>
          </div>
        </div>
      </div>

      {/* Preview: gradient button with HOVER ME */}
      <div className="flex-1 flex items-center justify-center py-10 px-4 bg-muted/30 dark:bg-neutral-900/50 min-h-[160px] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <button
          type="button"
          className="relative z-10 min-w-[140px] min-h-[44px] rounded-lg font-semibold text-black/90 no-underline motion-safe:transition-[background-position,color] motion-safe:duration-300 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          style={{
            background: data.gradient,
            backgroundSize: '200% 100%',
            backgroundPosition: 'left center',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundPosition = 'right center'
            e.currentTarget.style.color = '#fff'
            e.currentTarget.style.textDecoration = 'none'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundPosition = 'left center'
            e.currentTarget.style.color = ''
            e.currentTarget.style.textDecoration = ''
          }}
        >
          HOVER ME
        </button>
      </div>

      {/* Footer — Copy Vanilla CSS & Copy Tailwind only, same button styles as bg-gradient */}
      <div className="px-4 py-3 border-t border-black/5 dark:border-neutral-800 flex items-center justify-center gap-2 flex-wrap shrink-0">
        <button
          type="button"
          onClick={handleCopyCss}
          title="Copy Vanilla CSS"
          className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-lg border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground motion-safe:transition-colors motion-safe:duration-200 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-xs font-medium"
        >
          {copiedCss ? (
            <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>Copy Vanilla CSS</span>
        </button>
        <button
          type="button"
          onClick={handleCopyTailwind}
          title="Copy Tailwind CSS"
          className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-lg border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground motion-safe:transition-colors motion-safe:duration-200 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-xs font-medium"
        >
          {copiedTailwind ? (
            <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>Copy Tailwind CSS</span>
        </button>
      </div>
    </div>
  )
}

export default function ButtonGradientLayout() {
  const [numberValue, setNumberValue] = useState(12)
  const [typeValue, setTypeValue] = useState('Linear')
  const [gradients, setGradients] = useState<GradientCardData[]>([])
  const [builderOpen, setBuilderOpen] = useState(false)

  const generateGradient = () => {
    setGradients(buildButtonGradientCards(numberValue, typeValue))
  }

  useEffect(() => {
    generateGradient()
  }, [numberValue, typeValue])

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
      {/* Generator bar — same structure and styling as bg-gradient-layout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card dark:bg-neutral-950 p-4 sm:p-5 shadow-sm dark:shadow-neutral-900/50">
        <div className="flex-1">
          <h2 className="text-base font-semibold text-foreground tracking-tight">
            Button gradient generator
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Choose count and type, then generate.
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Input
            type="number"
            min={1}
            max={24}
            value={numberValue}
            onChange={(e) => setNumberValue(Math.max(1, Number(e.target.value) || 1))}
            placeholder="12"
            className="w-14 h-9 text-center rounded-lg border border-input bg-background text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
          />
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
            className="flex items-center gap-1.5 h-9 px-4 rounded-lg border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground font-medium motion-safe:transition-colors motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-sm"
          >
            <Wand2 className="w-4 h-4" />
            Build your own
          </button>
        </div>
      </div>
      <BuildYourOwnModal open={builderOpen} onOpenChange={setBuilderOpen} variant="button" />

      {/* Cards grid — same grid and animation as bg-gradient */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {gradients.map((data, index) => (
          <ButtonGradientCard
            key={`${data.srNo}-${data.gradient}`}
            data={data}
            index={index}
          />
        ))}
      </div>
    </div>
  )
}
