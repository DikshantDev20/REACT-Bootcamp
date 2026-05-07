'use client'

const img = "url('https://images.pexels.com/photos/258112/pexels-photo-258112.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound6 = () => {
  return (
    <>
      <style>{`
        @keyframes pnf6 {
          0%   { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .pnf6-clip {
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: pnf6 50s linear infinite;
          background-size: 200% auto;
          display: inline-block;
        }
        @keyframes pnf6-scan {
          0%   { transform: translateY(-100%); opacity: 0; }
          10%  { opacity: 0.6; }
          90%  { opacity: 0.6; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        .pnf6-scanline {
          animation: pnf6-scan 4s linear infinite;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(34,211,238,0.5), transparent);
        }
      `}</style>

      <section
        className="w-screen min-h-dvh flex items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #000510 0%, #00091c 50%, #000d24 100%)' }}
      >
        {/* grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(rgba(34,211,238,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.6) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
        />
        {/* scanning line */}
        <div className="pnf6-scanline absolute inset-x-0 top-0 pointer-events-none" />

        {/* corner accents */}
        <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-cyan-500/40 pointer-events-none" />
        <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-cyan-500/40 pointer-events-none" />
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-cyan-500/40 pointer-events-none" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-cyan-500/40 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 select-none">
          <p className="text-cyan-500/40 text-xs tracking-[0.4em] uppercase mb-4 font-mono">ERR_404 · SIGNAL_LOST</p>

          <span
            className="pnf6-clip font-black leading-none font-mono"
            style={{ fontSize: 'clamp(6.5rem, 22vw, 16rem)', backgroundImage: img }}
          >
            404
          </span>

          <span
            className="pnf6-clip font-semibold uppercase mt-2 font-mono"
            style={{ fontSize: 'clamp(0.9rem, 3vw, 2rem)', letterSpacing: '0.4em', backgroundImage: img }}
          >
            Page Not Found
          </span>

          <div className="flex items-center gap-3 mt-8">
            <div className="w-24 h-px bg-gradient-to-r from-transparent to-cyan-500/50" />
            <span className="text-cyan-500/40 text-xs tracking-[0.3em] uppercase font-mono">digital traces</span>
            <div className="w-24 h-px bg-gradient-to-l from-transparent to-cyan-500/50" />
          </div>

          <a
            href="/"
            className="mt-10 px-8 py-3 rounded text-xs tracking-[0.3em] uppercase border border-cyan-600/30 text-cyan-400 hover:border-cyan-400/60 hover:bg-cyan-950/30 transition-all duration-300 font-mono"
          >
            [ return home ]
          </a>
        </div>
      </section>
    </>
  )
}

export default PageNotFound6
