'use client'

import { useEffect, useState } from 'react'
import { Check, Copy, Minus, Plus, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { BuildYourOwnTextModal } from '@/components/shared/build-your-own-text-modal'

type TextGradientItem = {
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

function buildTextGradients(count: number, typeValue: string): TextGradientItem[] {
  const items: TextGradientItem[] = []
  const isRadial = typeValue === 'Radial'

  for (let i = 0; i < count; i++) {
    const color1 = getHexColorCode()
    const color2 = getHexColorCode()
    const degree = Math.floor(Math.random() * 360)
    const degreeString = `${degree}deg`

    const gradientValue = isRadial
      ? `radial-gradient(circle, ${color1}, ${color2})`
      : `linear-gradient(${degreeString}, ${color1}, ${color2})`

    const cssValue = `.gradient-text {
  background: ${gradientValue};
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
}`

    const tailwindValue = isRadial
      ? `bg-[radial-gradient(circle,${color1},${color2})] bg-clip-text text-transparent font-bold`
      : `bg-[linear-gradient(${degreeString},${color1},${color2})] bg-clip-text text-transparent font-bold`

    items.push({
      gradient: gradientValue,
      css: cssValue,
      tailwind: tailwindValue,
    })
  }
  return items
}

function TextGradientCard({
  item,
  index,
  onPreview,
}: {
  item: TextGradientItem
  index: number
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
      className="animate-gradient-card-in opacity-0 h-full flex flex-col rounded-2xl border border-black/10 dark:border-neutral-800 bg-card dark:bg-neutral-950 shadow-sm motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-lg dark:shadow-neutral-900/50 dark:hover:shadow-neutral-800/40 overflow-hidden"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Preview: TEXT / GRADIENT centered, bold, with gradient via clip */}
      <div className="flex-1 min-h-[140px] relative flex items-center justify-center p-4 bg-muted/20 dark:bg-neutral-900/50">
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />
        <div
          className="relative z-10 flex flex-col items-center justify-center text-center font-bold text-2xl sm:text-3xl leading-tight"
          style={{
            background: item.gradient,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            clipPath: 'border-box',
          }}
        >
          <span className="block">TEXT</span>
          <span className="block">GRADIENT</span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-black/5 dark:border-neutral-800 flex items-center justify-center gap-2 flex-wrap bg-background/80 dark:bg-neutral-950/80">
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
          <span>Copy CSS</span>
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
          <span>Copy Tailwind</span>
        </button>
        <button
          type="button"
          onClick={() => onPreview(item.gradient)}
          className="flex items-center justify-center h-8 px-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 motion-safe:transition-colors motion-safe:duration-200 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-xs font-medium"
        >
          Preview
        </button>
      </div>
    </div>
  )
}

export default function TextGradientLayout() {
  const [numberValue, setNumberValue] = useState(12)
  const [typeValue, setTypeValue] = useState('Linear')
  const [gradients, setGradients] = useState<TextGradientItem[]>([])
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewGradient, setPreviewGradient] = useState<string | null>(null)
  const [previewFontSize, setPreviewFontSize] = useState(48)
  const [builderOpen, setBuilderOpen] = useState(false)

  const generateGradient = () => {
    setGradients(buildTextGradients(numberValue, typeValue))
  }

  useEffect(() => {
    generateGradient()
  }, [numberValue, typeValue])

  const handlePreview = (gradient: string) => {
    setPreviewGradient(gradient)
    setPreviewFontSize(48)
    setPreviewOpen(true)
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
      {/* Generator bar — same structure as bg-gradient-layout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card dark:bg-neutral-950 p-4 sm:p-5 shadow-sm dark:shadow-neutral-900/50">
        <div className="flex-1">
          <h2 className="text-base font-semibold text-foreground tracking-tight">
            Text gradient generator
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Choose count and type, then generate. Copy CSS or open preview.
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
      <BuildYourOwnTextModal open={builderOpen} onOpenChange={setBuilderOpen} />

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {gradients.map((item, index) => (
          <TextGradientCard
            key={`${index}-${item.gradient}`}
            item={item}
            index={index}
            onPreview={handlePreview}
          />
        ))}
      </div>

      {/* Preview modal — 80vw × 80vh, centered, with font size controls */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent
          className="max-w-[80vw] w-[80vw] max-h-[80vh] h-[80vh] flex flex-col gap-4 p-6"
          showCloseButton
        >
          <DialogHeader>
            <DialogTitle>Text gradient preview</DialogTitle>
          </DialogHeader>
          <div className="flex-1 flex flex-col min-h-0">
            {/* Font size controls */}
            <div className="flex items-center justify-center gap-4 py-3 border-b border-border shrink-0">
              <span className="text-sm text-muted-foreground font-medium">
                Font size
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewFontSize((s) => Math.max(12, s - 4))}
                  className="flex items-center justify-center h-9 w-9 rounded-lg border border-border bg-muted/50 hover:bg-muted text-foreground motion-safe:transition-colors motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  title="Decrease font size"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="min-w-12 text-center text-sm font-mono tabular-nums">
                  {previewFontSize}px
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewFontSize((s) => Math.min(120, s + 4))}
                  className="flex items-center justify-center h-9 w-9 rounded-lg border border-border bg-muted/50 hover:bg-muted text-foreground motion-safe:transition-colors motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  title="Increase font size"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            {/* Preview area: gradient text centered */}
            <div className="flex-1 flex items-center justify-center min-h-[200px] overflow-auto">
              {previewGradient && (
                <div
                  className="text-center font-bold leading-tight"
                  style={{
                    background: previewGradient,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    clipPath: 'border-box',
                    fontSize: `${previewFontSize}px`,
                  }}
                >
                  <span className="block">TEXT</span>
                  <span className="block">GRADIENT</span>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
