'use client'

const img = "url('https://images.pexels.com/photos/349609/pexels-photo-349609.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound7 = () => {
  return (
    <>
      <style>{`
        @keyframes pnf7 {
          0%   { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .pnf7-clip {
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: pnf7 90s linear infinite;
          background-size: 200% auto;
          display: inline-block;
        }
        @keyframes pnf7-orb {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%       { transform: translate(20px, -15px) scale(1.05); }
          66%       { transform: translate(-15px, 10px) scale(0.97); }
        }
        .pnf7-orb { animation: pnf7-orb 10s ease-in-out infinite; }
        .pnf7-orb2 { animation: pnf7-orb 14s ease-in-out infinite reverse; }
        .pnf7-card {
          background: rgba(20, 4, 30, 0.65);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 0 0 1px rgba(216,180,254,0.12), 0 25px 60px rgba(0,0,0,0.5);
        }
      `}</style>

      <section
        className="w-screen min-h-dvh flex items-center justify-center relative overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 40% 40%, #260040 0%, #1a0030 50%, #0d0018 100%)' }}
      >
        {/* floating color orbs */}
        <div className="pnf7-orb absolute top-1/4 left-1/4 w-72 h-72 rounded-full pointer-events-none opacity-40"
          style={{ background: 'radial-gradient(circle, #e879f9 0%, #a855f7 50%, transparent 70%)' }} />
        <div className="pnf7-orb2 absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full pointer-events-none opacity-30"
          style={{ background: 'radial-gradient(circle, #f0abfc 0%, #c084fc 50%, transparent 70%)' }} />

        {/* glassmorphism card */}
        <div className="pnf7-card relative z-10 flex flex-col items-center text-center px-10 py-14 rounded-[2rem] select-none"
          style={{ maxWidth: '580px', width: '90%' }}>

          <span
            className="pnf7-clip font-black leading-none"
            style={{ fontSize: 'clamp(6rem, 20vw, 13rem)', backgroundImage: img }}
          >
            404
          </span>

          <span
            className="pnf7-clip font-semibold uppercase mt-2"
            style={{ fontSize: 'clamp(0.9rem, 3vw, 2rem)', letterSpacing: '0.4em', backgroundImage: img }}
          >
            Page Not Found
          </span>

          <div className="w-28 h-px mt-8 bg-gradient-to-r from-transparent via-pink-400/50 to-transparent" />
          <p className="text-pink-300/40 mt-4 text-xs tracking-[0.4em] uppercase">✿ dream cloud ✿</p>
          <p className="text-purple-400/30 mt-2 text-xs tracking-wider">softly lost in a daydream</p>

          <a
            href="/"
            className="mt-8 px-8 py-3 rounded-full text-xs tracking-[0.2em] uppercase border border-pink-400/25 text-pink-300 hover:border-pink-400/50 hover:bg-pink-950/30 transition-all duration-300"
          >
            Return Home
          </a>
        </div>
      </section>
    </>
  )
}

export default PageNotFound7
