'use client'

const img = "url('https://images.pexels.com/photos/1933239/pexels-photo-1933239.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound9 = () => {
  return (
    <>
      <style>{`
        @keyframes pnf9 {
          0%   { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .pnf9-clip {
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: pnf9 100s linear infinite;
          background-size: 200% auto;
          display: inline-block;
        }
        @keyframes pnf9-aurora {
          0%, 100% { opacity: 0.25; transform: skewX(0deg) scaleX(1); }
          25%       { opacity: 0.4; transform: skewX(2deg) scaleX(1.03); }
          50%       { opacity: 0.3; transform: skewX(-1deg) scaleX(0.98); }
          75%       { opacity: 0.45; transform: skewX(1deg) scaleX(1.02); }
        }
        .pnf9-aurora { animation: pnf9-aurora 12s ease-in-out infinite; }
        .pnf9-aurora2 { animation: pnf9-aurora 16s ease-in-out infinite reverse; animation-delay: 4s; }
      `}</style>

      <section
        className="w-screen min-h-dvh flex items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(to bottom, #000d0a 0%, #001410 50%, #000a0d 100%)' }}
      >
        {/* aurora curtains */}
        <div
          className="pnf9-aurora absolute inset-x-0 top-0 h-2/3 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(52,211,153,0.2) 0%, rgba(16,185,129,0.1) 40%, transparent 100%)' }}
        />
        <div
          className="pnf9-aurora2 absolute inset-x-0 top-0 h-1/2 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.1) 50%, transparent 100%)' }}
        />
        {/* star field */}
        <div
          className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #a7f3d0 1px, transparent 1px)', backgroundSize: '80px 80px' }}
        />

        <div className="relative z-10 flex flex-col items-center text-center px-6 select-none">
          <span
            className="pnf9-clip font-black leading-none"
            style={{ fontSize: 'clamp(6.5rem, 22vw, 16rem)', backgroundImage: img }}
          >
            404
          </span>

          <span
            className="pnf9-clip font-semibold uppercase mt-2"
            style={{ fontSize: 'clamp(1rem, 3.5vw, 2.5rem)', letterSpacing: '0.3em', backgroundImage: img }}
          >
            Page Not Found
          </span>

          <div className="flex items-center gap-4 mt-8">
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-teal-500/40" />
            <span className="text-teal-400/40 text-xs tracking-[0.4em] uppercase">aurora drift</span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-teal-500/40" />
          </div>

          <p className="text-emerald-900/60 mt-3 text-xs tracking-wider">wandering under the northern sky</p>

          <a
            href="/"
            className="mt-10 px-8 py-3 rounded-full text-xs tracking-[0.2em] uppercase border border-teal-600/30 text-teal-300 hover:border-teal-500/60 hover:bg-teal-950/30 transition-all duration-300"
          >
            Return Home
          </a>
        </div>
      </section>
    </>
  )
}

export default PageNotFound9
