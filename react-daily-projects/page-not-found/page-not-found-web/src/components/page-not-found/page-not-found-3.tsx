'use client'

const img = "url('https://images.pexels.com/photos/1191710/pexels-photo-1191710.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound3 = () => {
  return (
    <>
      <style>{`
        @keyframes pnf3 {
          0%   { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .pnf3-clip {
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: pnf3 65s linear infinite;
          background-size: 200% auto;
          display: inline-block;
        }
        .pnf3-card {
          box-shadow:
            0 0 0 1px rgba(251,191,36,0.2),
            0 0 40px rgba(251,191,36,0.08),
            0 25px 60px rgba(0,0,0,0.6);
        }
      `}</style>

      <section
        className="w-screen min-h-dvh flex items-center justify-center relative overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1c0f00 0%, #0e0800 60%, #050400 100%)' }}
      >
        {/* golden vignette glow at top */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(251,191,36,0.12) 0%, transparent 70%)' }}
        />

        {/* card */}
        <div
          className="pnf3-card relative z-10 flex flex-col items-center text-center px-10 py-14 rounded-3xl select-none"
          style={{ background: 'linear-gradient(160deg, rgba(28,15,0,0.9) 0%, rgba(18,10,0,0.95) 100%)', backdropFilter: 'blur(12px)', maxWidth: '600px', width: '90%' }}
        >
          <span
            className="pnf3-clip font-black leading-none"
            style={{ fontSize: 'clamp(6rem, 20vw, 13rem)', backgroundImage: img }}
          >
            404
          </span>

          <span
            className="pnf3-clip font-semibold uppercase mt-2"
            style={{ fontSize: 'clamp(0.9rem, 3vw, 2rem)', letterSpacing: '0.4em', backgroundImage: img }}
          >
            Page Not Found
          </span>

          <div className="w-full h-px mt-8 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

          <p className="text-amber-500/50 mt-5 text-xs tracking-[0.4em] uppercase">◈ molten gold ◈</p>
          <p className="text-amber-900/70 mt-2 text-xs tracking-wider">this page has been refined away</p>

          <a
            href="/"
            className="mt-8 px-8 py-3 rounded-full text-xs tracking-[0.2em] uppercase border border-amber-500/30 text-amber-400 hover:border-amber-400/60 hover:bg-amber-950/40 transition-all duration-300"
          >
            Return Home
          </a>
        </div>
      </section>
    </>
  )
}

export default PageNotFound3
