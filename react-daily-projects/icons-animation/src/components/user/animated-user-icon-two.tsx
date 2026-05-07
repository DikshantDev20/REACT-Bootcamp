'use client'

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, Check } from 'lucide-react';

interface AnimatedUserIconTwoProps {
  variant?: 'outline' | 'filled';
  size?: number;
  color?: string;
}

const AnimatedUserIconTwo = ({ variant = 'outline', size = 64, color = 'currentColor' }: AnimatedUserIconTwoProps) => {
  const isOutline = variant === 'outline';
  
  // Animation variants for different elements
  const headVariants = {
    initial: { 
      scale: 0,
      opacity: 0,
      pathLength: 0
    },
    animate: { 
      scale: 1,
      opacity: 1,
      pathLength: 1,
      transition: {
        duration: 0.8,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number], // Custom spring-like easing
        pathLength: { duration: 1, ease: "easeInOut" as const }
      }
    },
    hover: {
      scale: 1.15,
      rotate: [0, -8, 8, 0],
      y: -3,
      transition: { duration: 0.5, ease: "easeInOut" as const }
    }
  };

  const bodyVariants = {
    initial: { 
      pathLength: 0,
      opacity: 0,
      y: 10
    },
    animate: { 
      pathLength: 1,
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.3,
        ease: "easeOut" as const,
        pathLength: { duration: 1.2, ease: "easeInOut" as const }
      }
    },
    hover: {
      scaleY: 1.08,
      y: -2,
      transition: { duration: 0.4, ease: "easeOut" as const }
    }
  };

  const svgVariants = {
    hover: {
      scale: 1.15,
      rotate: [0, -5, 5, 0],
      transition: { 
        duration: 0.6,
        ease: "easeInOut" as const
      }
    }
  };

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isOutline ? 'none' : color}
      stroke={color}
      strokeWidth={isOutline ? 2 : 0}
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={svgVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
      style={{ 
        cursor: 'pointer',
        filter: 'drop-shadow(0 4px 12px rgba(59, 130, 246, 0.3))'
      }}
    >
      {/* Head/Circle */}
      <motion.path
        d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"
        variants={headVariants}
        fill={isOutline ? 'none' : color}
        style={{ originX: 0.5, originY: 0.29 }}
      />
      
      {/* Body */}
      <motion.path
        d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"
        variants={bodyVariants}
        fill={isOutline ? 'none' : color}
        style={{ originX: 0.5, originY: 0.75 }}
      />
    </motion.svg>
  );
};

const IconShowcase = () => {
  const [variant, setVariant] = useState<'outline' | 'filled'>('outline');
  const [copied, setCopied] = useState(false);
  const [size, setSize] = useState(64);
  const [color, setColor] = useState('#3b82f6');
  const [showCode, setShowCode] = useState(false);

  const componentCode = `import { motion } from 'framer-motion';

const AnimatedUserIconTwo = ({ variant = 'outline', size = 64, color = 'currentColor' }) => {
  const isOutline = variant === 'outline';
  
  const headVariants = {
    initial: { scale: 0, opacity: 0, pathLength: 0 },
    animate: { 
      scale: 1, opacity: 1, pathLength: 1,
      transition: {
        duration: 0.8,
        ease: [0.34, 1.56, 0.64, 1],
        pathLength: { duration: 1, ease: "easeInOut" }
      }
    },
    hover: {
      scale: 1.15,
      rotate: [0, -8, 8, 0],
      y: -3,
      transition: { duration: 0.5, ease: "easeInOut" }
    }
  };

  const bodyVariants = {
    initial: { pathLength: 0, opacity: 0, y: 10 },
    animate: { 
      pathLength: 1, opacity: 1, y: 0,
      transition: {
        duration: 1, delay: 0.3,
        ease: "easeOut",
        pathLength: { duration: 1.2, ease: "easeInOut" }
      }
    },
    hover: {
      scaleY: 1.08,
      y: -2,
      transition: { duration: 0.4, ease: "easeOut" as const }
    }
  };

  const svgVariants = {
    hover: {
      scale: 1.15,
      rotate: [0, -5, 5, 0],
      transition: { 
        duration: 0.6,
        ease: "easeInOut" as const
      }
    }
  };

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size} height={size}
      viewBox="0 0 24 24"
      fill={isOutline ? 'none' : color}
      stroke={color}
      strokeWidth={isOutline ? 2 : 0}
      variants={svgVariants}
      initial="initial" 
      animate="animate" 
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
      style={{ 
        cursor: 'pointer',
        filter: 'drop-shadow(0 4px 12px rgba(59, 130, 246, 0.3))'
      }}
    >
      <motion.path
        d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"
        variants={headVariants}
        fill={isOutline ? 'none' : color}
        style={{ originX: 0.5, originY: 0.29 }}
      />
      <motion.path
        d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"
        variants={bodyVariants}
        fill={isOutline ? 'none' : color}
        style={{ originX: 0.5, originY: 0.75 }}
      />
    </motion.svg>
  );
};`;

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
    a.download = 'AnimatedUserIcon.jsx';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Animated Icon Library
          </h1>
          <p className="text-muted-foreground text-lg">Professional Framer Motion SVG Animations</p>
        </motion.div>

        {/* Main Showcase */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Preview Panel */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-8 border border-border"
          >
            <h2 className="text-2xl font-semibold mb-6 text-foreground">Live Preview</h2>
            
            <div className="flex justify-center items-center h-64 bg-background rounded-xl mb-6 border border-border">
              <AnimatedUserIconTwo variant={variant} size={size} color={color} />
            </div>

            {/* Controls */}
            <div className="space-y-6">
              {/* Variant Toggle */}
              <div>
                <label className="block text-sm font-medium mb-3 text-foreground">Variant</label>
                <div className="flex gap-3">
                  {(['outline', 'filled'] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setVariant(v)}
                      className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                        variant === v
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/50'
                          : 'bg-muted text-foreground hover:bg-accent'
                      }`}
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
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              {/* Color Picker */}
              <div>
                <label className="block text-sm font-medium mb-3 text-foreground">Color</label>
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
            className="bg-card rounded-2xl p-8 border border-border"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-foreground">Component Code</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowCode(!showCode)}
                  className="px-4 py-2 bg-primary hover:bg-primary/90 rounded-lg transition-colors text-primary-foreground"
                >
                  {showCode ? 'Hide Code' : 'Show Code'}
                </button>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-accent rounded-lg transition-colors text-foreground"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 rounded-lg transition-colors text-primary-foreground"
                >
                  <Download size={16} />
                  Download
                </button>
              </div>
            </div>
            
            {showCode ? (
              <div className="bg-background rounded-xl p-4 h-96 overflow-auto border border-border">
                <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">
                  <code>{componentCode}</code>
                </pre>
              </div>
            ) : (
              <div className="bg-background rounded-xl p-8 h-96 flex items-center justify-center border border-border">
                <div className="text-center text-muted-foreground">
                  <p className="text-lg mb-2">👆 Click "Show Code" to view the component</p>
                  <p className="text-sm">The code will be displayed here</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Pro Tips Section */}
        {/* <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-8"
        >
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <span className="text-3xl">🎨</span>
            Pro Tips: Framer Motion in SVGs
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 text-slate-300">
            <div>
              <h3 className="font-semibold text-white mb-2">1. PathLength Animation</h3>
              <p className="text-sm">Use <code className="bg-slate-800 px-2 py-1 rounded">pathLength: 0</code> to <code className="bg-slate-800 px-2 py-1 rounded">1</code> for smooth drawing effects</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-2">2. Transform Origin</h3>
              <p className="text-sm">Set <code className="bg-slate-800 px-2 py-1 rounded">originX</code> and <code className="bg-slate-800 px-2 py-1 rounded">originY</code> for proper rotation/scale pivots</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-2">3. Custom Easings</h3>
              <p className="text-sm">Use cubic-bezier arrays like <code className="bg-slate-800 px-2 py-1 rounded">[0.34, 1.56, 0.64, 1]</code> for bouncy effects</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-2">4. Stagger Animations</h3>
              <p className="text-sm">Add <code className="bg-slate-800 px-2 py-1 rounded">delay</code> to different paths for sequential animations</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-2">5. Hover Interactions</h3>
              <p className="text-sm">Use <code className="bg-slate-800 px-2 py-1 rounded">whileHover</code> with subtle scale/rotate for engagement</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-2">6. Variants Pattern</h3>
              <p className="text-sm">Define animation states in variants for clean, reusable code</p>
            </div>
          </div>
        </motion.div> */}

        {/* Usage Example */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-card rounded-2xl p-8 border border-border"
        >
          <h2 className="text-2xl font-semibold mb-4 text-foreground">Usage Example</h2>
          <div className="bg-background rounded-xl p-4 border border-border">
            <pre className="text-sm text-foreground font-mono">
              <code>{`// Install Framer Motion
npm install framer-motion

// Use in your component
import AnimatedUserIconTwo from './AnimatedUserIconTwo';

<AnimatedUserIconTwo variant="outline" size={48} color="#3b82f6" />
<AnimatedUserIconTwo variant="filled" size={64} color="#8b5cf6" />`}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// Export both the showcase component and the icon component for reuse
export { AnimatedUserIconTwo };
export default IconShowcase;