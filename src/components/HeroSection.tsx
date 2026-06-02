export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Radial gradient center glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(255,255,255,0.04),transparent)]" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p className="text-zinc-500 text-[10px] tracking-[0.5em] uppercase mb-10">
          Colección Urbana · 2026
        </p>

        <h1 className="text-[clamp(4rem,12vw,9rem)] font-bold text-white leading-[0.88] tracking-tighter mb-8">
          Viste la
          <br />
          <span className="text-zinc-500">ciudad.</span>
        </h1>

        <p className="text-zinc-400 text-lg max-w-sm mx-auto leading-relaxed mb-14">
          Ropa urbana con carácter. Piezas pensadas para quienes saben lo que quieren.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#polos"
            className="px-9 py-4 bg-white text-black text-[11px] tracking-[0.35em] uppercase font-semibold hover:bg-zinc-100 transition-colors duration-200"
          >
            Ver Colección
          </a>
          <a
            href="#nosotros"
            className="px-9 py-4 border border-white/20 text-white text-[11px] tracking-[0.35em] uppercase hover:bg-white/5 hover:border-white/40 transition-all duration-200"
          >
            Quiénes Somos
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="w-px h-14 bg-gradient-to-b from-white/25 to-transparent" />
        <span className="text-zinc-600 text-[9px] tracking-[0.4em] uppercase">Scroll</span>
      </div>
    </section>
  )
}
