"use client"

export function ThemeTest() {
  return (
    <div 
      className="container mx-auto p-8 space-y-8"
      style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}
    >
      <h1 
        className="text-4xl font-bold mb-8"
        style={{ color: 'var(--foreground)' }}
      >
        Primary, Secondary & Gradient Color Test
      </h1>

      {/* Primary Color Section */}
      <div className="space-y-4">
        <h2 
          className="text-2xl font-semibold"
          style={{ color: 'var(--foreground)' }}
        >
          Primary Color
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '4px solid var(--primary)',
              backgroundColor: 'var(--primary)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Primary Background
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              Full primary color background with primary foreground text. Used for main actions, buttons, and highlights.
            </p>
          </div>
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '4px solid var(--primary)',
              backgroundColor: 'var(--background)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--foreground)' }}
            >
              Primary Border
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--foreground)', opacity: 0.8 }}
            >
              Primary color used as border on background. Creates emphasis and draws attention to important elements.
            </p>
          </div>
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '2px solid var(--border)',
              backgroundColor: 'var(--background)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--primary)' }}
            >
              Primary Text Color
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--foreground)', opacity: 0.7 }}
            >
              Primary color used as text color. Shows how primary color appears when used for typography.
            </p>
          </div>
        </div>
      </div>

      {/* Secondary Color Section */}
      <div className="space-y-4">
        <h2 
          className="text-2xl font-semibold"
          style={{ color: 'var(--foreground)' }}
        >
          Secondary Color
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '4px solid var(--secondary)',
              backgroundColor: 'var(--secondary)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--secondary-foreground)' }}
            >
              Secondary Background
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--secondary-foreground)', opacity: 0.9 }}
            >
              Full secondary color background with secondary foreground text. Used for less prominent UI elements and secondary actions.
            </p>
          </div>
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '4px solid var(--secondary)',
              backgroundColor: 'var(--background)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--foreground)' }}
            >
              Secondary Border
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--foreground)', opacity: 0.8 }}
            >
              Secondary color used as border on background. Provides subtle separation and structure to components.
            </p>
          </div>
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '2px solid var(--border)',
              backgroundColor: 'var(--background)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--secondary)' }}
            >
              Secondary Text Color
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--foreground)', opacity: 0.7 }}
            >
              Secondary color used as text color. Demonstrates secondary color in typography applications.
            </p>
          </div>
        </div>
      </div>

      {/* Gradient Colors - Primary to Secondary */}
      <div className="space-y-4">
        <h2 
          className="text-2xl font-semibold"
          style={{ color: 'var(--foreground)' }}
        >
          Gradient Colors (Primary to Secondary)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Horizontal Gradient */}
          <div 
            className="p-8 rounded-lg"
            style={{
              background: 'linear-gradient(to right, var(--primary), var(--secondary))',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-xl mb-3"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Horizontal Gradient
            </p>
            <p 
              className="text-sm mb-2"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              Left to Right: Primary → Secondary
            </p>
            <p 
              className="text-xs"
              style={{ color: 'var(--primary-foreground)', opacity: 0.8 }}
            >
              This gradient flows from primary color on the left to secondary color on the right. Perfect for hero sections and banners.
            </p>
          </div>

          {/* Vertical Gradient */}
          <div 
            className="p-8 rounded-lg"
            style={{
              background: 'linear-gradient(to bottom, var(--primary), var(--secondary))',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-xl mb-3"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Vertical Gradient
            </p>
            <p 
              className="text-sm mb-2"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              Top to Bottom: Primary → Secondary
            </p>
            <p 
              className="text-xs"
              style={{ color: 'var(--primary-foreground)', opacity: 0.8 }}
            >
              This gradient flows from primary color at the top to secondary color at the bottom. Great for cards and containers.
            </p>
          </div>

          {/* Diagonal Gradient */}
          <div 
            className="p-8 rounded-lg"
            style={{
              background: 'linear-gradient(to bottom right, var(--primary), var(--secondary))',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-xl mb-3"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Diagonal Gradient
            </p>
            <p 
              className="text-sm mb-2"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              Top-Left to Bottom-Right: Primary → Secondary
            </p>
            <p 
              className="text-xs"
              style={{ color: 'var(--primary-foreground)', opacity: 0.8 }}
            >
              Diagonal gradient creates dynamic visual interest. Useful for modern UI designs and featured content.
            </p>
          </div>

          {/* Reverse Diagonal Gradient */}
          <div 
            className="p-8 rounded-lg"
            style={{
              background: 'linear-gradient(to bottom left, var(--primary), var(--secondary))',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-xl mb-3"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Reverse Diagonal
            </p>
            <p 
              className="text-sm mb-2"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              Top-Right to Bottom-Left: Primary → Secondary
            </p>
            <p 
              className="text-xs"
              style={{ color: 'var(--primary-foreground)', opacity: 0.8 }}
            >
              Alternative diagonal direction for variety in design layouts and visual composition.
            </p>
          </div>
        </div>
      </div>

      {/* Gradient Colors - Secondary to Primary */}
      <div className="space-y-4">
        <h2 
          className="text-2xl font-semibold"
          style={{ color: 'var(--foreground)' }}
        >
          Gradient Colors (Secondary to Primary)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Horizontal Reverse Gradient */}
          <div 
            className="p-8 rounded-lg"
            style={{
              background: 'linear-gradient(to right, var(--secondary), var(--primary))',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-xl mb-3"
              style={{ color: 'var(--secondary-foreground)' }}
            >
              Horizontal Gradient (Reversed)
            </p>
            <p 
              className="text-sm mb-2"
              style={{ color: 'var(--secondary-foreground)', opacity: 0.9 }}
            >
              Left to Right: Secondary → Primary
            </p>
            <p 
              className="text-xs"
              style={{ color: 'var(--secondary-foreground)', opacity: 0.8 }}
            >
              Reversed gradient direction. Secondary color starts on the left, transitioning to primary on the right.
            </p>
          </div>

          {/* Vertical Reverse Gradient */}
          <div 
            className="p-8 rounded-lg"
            style={{
              background: 'linear-gradient(to bottom, var(--secondary), var(--primary))',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-xl mb-3"
              style={{ color: 'var(--secondary-foreground)' }}
            >
              Vertical Gradient (Reversed)
            </p>
            <p 
              className="text-sm mb-2"
              style={{ color: 'var(--secondary-foreground)', opacity: 0.9 }}
            >
              Top to Bottom: Secondary → Primary
            </p>
            <p 
              className="text-xs"
              style={{ color: 'var(--secondary-foreground)', opacity: 0.8 }}
            >
              Reversed vertical gradient. Secondary at top transitions to primary at bottom.
            </p>
          </div>

          {/* Radial Gradient */}
          <div 
            className="p-8 rounded-lg"
            style={{
              background: 'radial-gradient(circle, var(--primary) 0%, var(--secondary) 100%)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-xl mb-3"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Radial Gradient
            </p>
            <p 
              className="text-sm mb-2"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              Center Out: Primary → Secondary
            </p>
            <p 
              className="text-xs"
              style={{ color: 'var(--primary-foreground)', opacity: 0.8 }}
            >
              Radial gradient creates a spotlight effect. Primary color at center, fading to secondary at edges.
            </p>
          </div>

          {/* Conic Gradient */}
          <div 
            className="p-8 rounded-lg"
            style={{
              background: 'conic-gradient(from 0deg, var(--primary), var(--secondary), var(--primary))',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <p 
              className="font-bold text-xl mb-3"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Conic Gradient
            </p>
            <p 
              className="text-sm mb-2"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              Rotating: Primary → Secondary → Primary
            </p>
            <p 
              className="text-xs"
              style={{ color: 'var(--primary-foreground)', opacity: 0.8 }}
            >
              Conic gradient rotates around a center point. Creates circular color transitions for unique effects.
            </p>
          </div>
        </div>
      </div>

      {/* Combined Primary and Secondary Usage */}
      <div className="space-y-4">
        <h2 
          className="text-2xl font-semibold"
          style={{ color: 'var(--foreground)' }}
        >
          Combined Primary & Secondary Usage
        </h2>
        <div 
          className="p-8 rounded-lg space-y-4"
          style={{
            border: '4px solid var(--primary)',
            background: `linear-gradient(135deg, var(--card) 0%, var(--muted) 100%)`,
            borderRadius: 'var(--radius-lg)'
          }}
        >
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '2px solid var(--primary)',
              backgroundColor: 'var(--primary)',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Primary Section
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              This section uses primary color as background with primary foreground text. It's nested within a gradient container.
            </p>
          </div>
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '2px solid var(--secondary)',
              backgroundColor: 'var(--secondary)',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--secondary-foreground)' }}
            >
              Secondary Section
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--secondary-foreground)', opacity: 0.9 }}
            >
              This section uses secondary color as background with secondary foreground text. Shows how both colors work together.
            </p>
          </div>
          <div 
            className="p-6 rounded-lg"
            style={{
              background: 'linear-gradient(to right, var(--primary), var(--secondary))',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <p 
              className="font-bold text-lg mb-2"
              style={{ color: 'var(--primary-foreground)' }}
            >
              Gradient Section
            </p>
            <p 
              className="text-sm"
              style={{ color: 'var(--primary-foreground)', opacity: 0.9 }}
            >
              This section demonstrates a gradient combining both primary and secondary colors in a single element.
            </p>
          </div>
        </div>
      </div>

      {/* Text with Gradient */}
      <div className="space-y-4">
        <h2 
          className="text-2xl font-semibold"
          style={{ color: 'var(--foreground)' }}
        >
          Gradient Text Effects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '2px solid var(--border)',
              backgroundColor: 'var(--background)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <h3 
              className="text-3xl font-bold mb-3"
              style={{
                background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Gradient Text Heading
            </h3>
            <p 
              className="text-sm"
              style={{ color: 'var(--foreground)', opacity: 0.8 }}
            >
              Text can use gradient colors with background-clip. This creates beautiful gradient text effects using primary and secondary colors.
            </p>
          </div>
          <div 
            className="p-6 rounded-lg"
            style={{
              border: '2px solid var(--border)',
              backgroundColor: 'var(--background)',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <h3 
              className="text-3xl font-bold mb-3"
              style={{
                background: 'linear-gradient(to bottom right, var(--secondary), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Diagonal Gradient Text
            </h3>
            <p 
              className="text-sm"
              style={{ color: 'var(--foreground)', opacity: 0.8 }}
            >
              Different gradient directions can be applied to text. This example uses a diagonal gradient from secondary to primary.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
