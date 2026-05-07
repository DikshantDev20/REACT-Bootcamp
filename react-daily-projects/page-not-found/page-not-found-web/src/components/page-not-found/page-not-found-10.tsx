'use client'

const img = "url('https://images.pexels.com/photos/310452/pexels-photo-310452.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound10 = () => {
  return (
    <>
      <style>{`
        @keyframes pnf10 {
          0%   { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .pnf10-clip {
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: pnf10 40s linear infinite;
          background-size: 200% auto;
          display: inline-block;
        }
        .pnf10-card {
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.08),
            0 0 60px rgba(167,139,250,0.08),
            0 30px 80px rgba(0,0,0,0.5);
        }
        @keyframes pnf10-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .pnf10-shimmer-bar {
          background: linear-gradient(90deg,
            transparent 0%, rgba(255,255,255,0.15) 40%,
            rgba(255,255,255,0.4) 50%,
            rgba(255,255,255,0.15) 60%, transparent 100%);
          background-size: 200% auto;
          animation: pnf10-shimmer 3s linear infinite;
          height: 1px;
        }
      `}</style>

      <section
        className="w-screen min-h-dvh flex items-center justify-center relative overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, #0d0d14 0%, #080810 60%, #050508 100%)' }}
      >
        {/* prismatic light streak top-right */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] opacity-20 pointer-events-none"
          style={{ background: 'conic-gradient(from 210deg at 100% 0%, #a78bfa, #38bdf8, #f0abfc, #a78bfa)', filter: 'blur(60px)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-15 pointer-events-none"
          style={{ background: 'conic-gradient(from 30deg at 0% 100%, #818cf8, #34d399, #c084fc, #818cf8)', filter: 'blur(70px)' }}
        />

        {/* glass card */}
        <div className="pnf10-card relative z-10 flex flex-col items-center text-center px-10 py-14 rounded-[2.5rem] select-none"
          style={{ maxWidth: '580px', width: '90%' }}>

          <div className="pnf10-shimmer-bar w-20 mb-8 rounded-full" />

          <span
            className="pnf10-clip font-black leading-none"
            style={{ fontSize: 'clamp(6rem, 20vw, 13rem)', backgroundImage: img }}
          >
            404
          </span>

          <span
            className="pnf10-clip font-semibold uppercase mt-2"
            style={{ fontSize: 'clamp(0.9rem, 3vw, 2rem)', letterSpacing: '0.4em', backgroundImage: img }}
          >
            Page Not Found
          </span>

          <div className="pnf10-shimmer-bar w-28 mt-8 rounded-full" />

          <p className="text-white/20 mt-5 text-xs tracking-[0.4em] uppercase">◇ crystal prism ◇</p>
          <p className="text-white/15 mt-2 text-xs tracking-wider">refracted into the void</p>

          <a
            href="/"
            className="mt-8 px-8 py-3 rounded-full text-xs tracking-[0.2em] uppercase border border-white/10 text-white/50 hover:border-white/25 hover:text-white/80 hover:bg-white/5 transition-all duration-300"
          >
            Return Home
          </a>
        </div>
      </section>
    </>
  )
}

export default PageNotFound10
