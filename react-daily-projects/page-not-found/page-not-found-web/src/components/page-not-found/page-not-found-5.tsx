'use client'

const img = "url('https://images.pexels.com/photos/87611/pexels-photo-87611.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound5 = () => {
  return (
    <>
      <style>{`
        @keyframes pnf5 {
          0%   { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .pnf5-clip {
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: pnf5 45s linear infinite;
          background-size: 200% auto;
          display: inline-block;
        }
        @keyframes pnf5-pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50%       { opacity: 0.7; transform: scale(1.03); }
        }
        .pnf5-glow {
          animation: pnf5-pulse 3s ease-in-out infinite;
          border-radius: 50%;
          filter: blur(60px);
        }
      `}</style>

      <section
        className="w-screen min-h-dvh flex items-center justify-center relative overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 80%, #1a0500 0%, #0e0200 55%, #060100 100%)' }}
      >
        {/* lava glow pools */}
        <div className="pnf5-glow absolute bottom-0 left-1/4 w-80 h-40 bg-orange-600/30 pointer-events-none" />
        <div className="pnf5-glow absolute bottom-0 right-1/4 w-60 h-32 bg-red-700/25 pointer-events-none" style={{ animationDelay: '1.5s' }} />
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(45deg, #dc2626 25%, transparent 25%), linear-gradient(-45deg, #ea580c 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #dc2626 75%), linear-gradient(-45deg, transparent 75%, #ea580c 75%)', backgroundSize: '4px 4px' }}
        />

        <div className="relative z-10 flex flex-col items-center text-center px-6 select-none">
          <span
            className="pnf5-clip font-black leading-none"
            style={{ fontSize: 'clamp(6.5rem, 22vw, 16rem)', backgroundImage: img }}
          >
            404
          </span>

          <span
            className="pnf5-clip font-bold uppercase mt-2"
            style={{ fontSize: 'clamp(1rem, 3.5vw, 2.5rem)', letterSpacing: '0.25em', backgroundImage: img }}
          >
            Page Not Found
          </span>

          <div className="w-32 h-px mt-8 bg-gradient-to-r from-transparent via-orange-500/70 to-transparent" />
          <p className="text-orange-500/50 mt-4 text-xs tracking-[0.4em] uppercase">▲ magma flow ▲</p>
          <p className="text-red-900/50 mt-2 text-xs tracking-wider">this page fell into the abyss</p>

          <a
            href="/"
            className="mt-10 px-8 py-3 rounded-full text-xs tracking-[0.2em] uppercase border border-orange-600/40 text-orange-400 hover:border-orange-500/70 hover:bg-orange-950/40 transition-all duration-300"
          >
            Return Home
          </a>
        </div>
      </section>
    </>
  )
}

export default PageNotFound5
