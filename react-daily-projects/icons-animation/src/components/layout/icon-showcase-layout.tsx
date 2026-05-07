'use client'

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Download, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IconShowcaseLayoutProps {
  iconComponent: React.ComponentType<any>;
  iconName: string;
  defaultProps?: Record<string, any>;
  onClose: () => void;
}

export default function IconShowcaseLayout({
  iconComponent: IconComponent,
  iconName,
  defaultProps = {},
  onClose,
}: IconShowcaseLayoutProps) {
  // Initialize state with defaultProps, ensuring proper defaults
  const [variant, setVariant] = useState<'outline' | 'filled'>(defaultProps.variant || 'outline');
  const [copied, setCopied] = useState(false);
  const [size, setSize] = useState(defaultProps.size || 64);
  const [color, setColor] = useState(defaultProps.color || '#7033ff');
  const [strokeWidth, setStrokeWidth] = useState(defaultProps.strokeWidth || 2);

  // Get primary color from theme CSS variable on mount
  useEffect(() => {
    if (!defaultProps.color && typeof window !== 'undefined') {
      const computedStyle = getComputedStyle(document.documentElement);
      const primaryColor = computedStyle.getPropertyValue('--primary').trim();
      // Create a temporary element to get computed color
      const testEl = document.createElement('div');
      testEl.style.color = `oklch(${primaryColor})`;
      testEl.style.position = 'absolute';
      testEl.style.visibility = 'hidden';
      document.body.appendChild(testEl);
      const rgb = window.getComputedStyle(testEl).color;
      document.body.removeChild(testEl);
      // Convert rgb/rgba to hex
      const rgbMatch = rgb.match(/\d+/g);
      if (rgbMatch && rgbMatch.length >= 3) {
        const hex = '#' + rgbMatch.slice(0, 3).map(x => {
          const hex = parseInt(x).toString(16);
          return hex.length === 1 ? '0' + hex : hex;
        }).join('');
        setColor(hex);
      }
    }
  }, []);

  // Update state when defaultProps change
  useEffect(() => {
    if (defaultProps.variant) setVariant(defaultProps.variant);
    if (defaultProps.size) setSize(defaultProps.size);
    if (defaultProps.color) setColor(defaultProps.color);
    if (defaultProps.strokeWidth) setStrokeWidth(defaultProps.strokeWidth);
  }, [defaultProps]);

  // Generate component code - determine correct import path
  const getImportPath = () => {
    const nameLower = iconName.toLowerCase();
    if (nameLower.includes('chevron') || nameLower.includes('arrow')) {
      return `@/components/icons/arrows/${nameLower}`;
    }
    if (nameLower.includes('circle')) {
      return `@/components/icons/success/${nameLower}`;
    }
    if (nameLower.includes('user')) {
      return `@/components/icons/user/${nameLower}`;
    }
    return `@/components/icons/${nameLower}`;
  };

  const componentCode = `import ${iconName} from '${getImportPath()}';

<${iconName}
  variant="${variant}"
  size={${size}}
  color="${color}"
${variant === 'outline' ? `  strokeWidth={${strokeWidth}}` : ''}
/>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(componentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([componentCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${iconName}.tsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Overlay with solid background color */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-primary"
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative w-full max-w-6xl max-h-[90vh] overflow-auto z-10",
            "bg-card border-2 border-border rounded-3xl shadow-2xl"
          )}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className={cn(
              "absolute top-4 right-4 z-10",
              "flex items-center justify-center w-10 h-10 rounded-full",
              "bg-background hover:bg-accent",
              "border-2 border-border",
              "transition-colors",
              "shadow-lg"
            )}
            aria-label="Close"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>

          <div className="p-6 sm:p-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                {iconName}
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base">
                Interactive Icon Showcase
              </p>
            </motion.div>

            {/* Main Showcase */}
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-8">
              {/* Preview Panel */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className={cn(
                  "bg-background rounded-2xl p-6 sm:p-8",
                  "border-2 border-border shadow-lg"
                )}
              >
                <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-foreground">
                  Live Preview
                </h2>

                <div className="flex justify-center items-center h-48 sm:h-64 bg-card rounded-xl mb-6 border-2 border-border shadow-md">
                  <IconComponent
                    variant={variant}
                    size={size}
                    color={color}
                    strokeWidth={variant === 'outline' ? strokeWidth : undefined}
                  />
                </div>

                {/* Controls */}
                <div className="space-y-6">
                  {/* Variant Toggle */}
                  <div>
                    <label className="block text-sm font-medium mb-3 text-foreground">
                      Variant
                    </label>
                    <div className="flex gap-3">
                      {(['outline', 'filled'] as const).map((v) => (
                        <button
                          key={v}
                          onClick={() => setVariant(v)}
                          className={cn(
                            "flex-1 py-2 px-4 rounded-lg font-medium transition-all",
                            variant === v
                              ? 'bg-primary text-primary-foreground shadow-lg'
                              : 'bg-muted text-foreground hover:bg-accent border border-border'
                          )}
                        >
                          {v.charAt(0).toUpperCase() + v.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size Slider */}
                  <div>
                    <label className="block text-sm font-medium mb-3 text-foreground">
                      Size: {size}px
                    </label>
                    <input
                      type="range"
                      min="32"
                      max="128"
                      value={size}
                      onChange={(e) => setSize(Number(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary border border-border"
                    />
                  </div>

                  {/* Stroke Width Slider - Only show for outline variant */}
                  {variant === 'outline' && (
                    <div>
                      <label className="block text-sm font-medium mb-3 text-foreground">
                        Stroke Width: {strokeWidth}px
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        step="0.5"
                        value={strokeWidth}
                        onChange={(e) => setStrokeWidth(Number(e.target.value))}
                        className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary border border-border"
                      />
                    </div>
                  )}

                  {/* Color Picker */}
                  <div>
                    <label className="block text-sm font-medium mb-3 text-foreground">
                      Color
                    </label>
                    <div className="flex gap-3">
                      <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="w-16 h-10 rounded-lg cursor-pointer bg-muted border-2 border-border"
                      />
                      <input
                        type="text"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="flex-1 px-4 py-2 bg-muted rounded-lg border border-border focus:outline-none focus:border-primary text-foreground"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Code Panel */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className={cn(
                  "bg-background rounded-2xl p-6 sm:p-8",
                  "border-2 border-border shadow-lg"
                )}
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
                    Component Code
                  </h2>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      onClick={handleCopy}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg transition-colors",
                        "bg-muted hover:bg-accent text-foreground border border-border",
                        "flex-1 sm:flex-initial"
                      )}
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      onClick={handleDownload}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg transition-colors",
                        "bg-primary hover:bg-primary/90 text-primary-foreground",
                        "flex-1 sm:flex-initial"
                      )}
                    >
                      <Download size={16} />
                      Download
                    </button>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-4 h-64 sm:h-96 overflow-auto border-2 border-border shadow-md">
                  <pre className="text-xs sm:text-sm text-foreground font-mono">
                    <code>{componentCode}</code>
                  </pre>
                </div>
              </motion.div>
            </div>

            {/* Pro Tips Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className={cn(
                "bg-background border-2 border-border rounded-2xl p-6 sm:p-8 shadow-lg"
              )}
            >
              <h2 className="text-xl sm:text-2xl font-semibold mb-6 flex items-center gap-2 text-foreground">
                <span className="text-2xl sm:text-3xl">🎨</span>
                Pro Tips: Icon Customization
              </h2>

              <div className="grid md:grid-cols-2 gap-6 text-muted-foreground">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">1. Variant Selection</h3>
                  <p className="text-sm">
                    Choose between <code className="bg-card px-2 py-1 rounded text-foreground">outline</code> and{' '}
                    <code className="bg-card px-2 py-1 rounded text-foreground">filled</code> variants for different styles
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-2">2. Size Control</h3>
                  <p className="text-sm">
                    Adjust size from 32px to 128px for optimal display across different contexts
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-2">3. Stroke Width</h3>
                  <p className="text-sm">
                    Fine-tune stroke width from 1px to 5px for precise visual control
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-2">4. Color Customization</h3>
                  <p className="text-sm">
                    Use hex colors, CSS color names, or theme variables for consistent styling
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

