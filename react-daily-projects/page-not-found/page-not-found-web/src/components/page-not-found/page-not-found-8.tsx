'use client'

const img = "url('https://images.pexels.com/photos/1486974/pexels-photo-1486974.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound8 = () => {
  return (
    <>
      <style>{`
        @keyframes pnf8 {
          0%   { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .pnf8-clip {
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: pnf8 60s linear infinite;
          background-size: 200% auto;
          display: inline-block;
        }
        @keyframes pnf8-noise {
          0%  { transform: translate(0, 0); }
          10% { transform: translate(-1px, 1px); }
          20% { transform: translate(1px, -1px); }
          30% { transform: translate(-1px, 0px); }
          40% { transform: translate(1px, 1px); }
          50% { transform: translate(0px, -1px); }
          60% { transform: translate(-1px, 1px); }
          70% { transform: translate(1px, 0px); }
          80% { transform: translate(-1px, -1px); }
          90% { transform: translate(1px, 1px); }
          100%{ transform: translate(0, 0); }
        }
        .pnf8-noise { animation: pnf8-noise 0.2s steps(1) infinite; }
      `}</style>

      <section
        className="w-screen min-h-dvh flex items-center justify-center relative overflow-hidden"
        style={{ background: '#0a0a0a' }}
      >
        {/* subtle noise texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")', backgroundSize: '200px 200px' }}
        />
        {/* vertical rule */}
        <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-zinc-700/30 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 select-none">
          <p className="text-zinc-600 text-xs tracking-[0.5em] uppercase mb-6 font-mono">— error —</p>

          <span
            className="pnf8-clip font-black leading-none"
            style={{ fontSize: 'clamp(6.5rem, 22vw, 16rem)', backgroundImage: img }}
          >
            404
          </span>

          <span
            className="pnf8-clip font-semibold uppercase mt-2"
            style={{ fontSize: 'clamp(1rem, 3.5vw, 2.5rem)', letterSpacing: '0.4em', backgroundImage: img }}
          >
            Page Not Found
          </span>

          <div className="flex items-center gap-4 mt-8">
            <div className="w-16 h-px bg-zinc-700/60" />
            <span className="text-zinc-600 text-xs tracking-[0.4em] uppercase">urban concrete</span>
            <div className="w-16 h-px bg-zinc-700/60" />
          </div>

          <p className="text-zinc-700 mt-3 text-xs tracking-wider">rough edges, no destination</p>

          <a
            href="/"
            className="mt-10 px-8 py-3 text-xs tracking-[0.3em] uppercase border border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 transition-all duration-300 rounded"
          >
            Return Home
          </a>
        </div>
      </section>
    </>
  )
}

export default PageNotFound8
