export function AboutSection() {
  return (
    <section id="nosotros" className="py-28 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-start">
          <div className="md:sticky md:top-24">
            <span className="text-[10px] tracking-[0.4em] text-zinc-400 uppercase mb-5 block">
              Quiénes somos
            </span>
            <h2 className="text-[clamp(3rem,6vw,5rem)] font-bold text-zinc-900 tracking-tight leading-[0.9]">
              Más que
              <br />
              ropa.
            </h2>

            <div className="mt-12 flex gap-10">
              <div>
                <p className="text-4xl font-bold text-zinc-900">5</p>
                <p className="text-[10px] text-zinc-400 tracking-[0.3em] uppercase mt-1.5">
                  Categorías
                </p>
              </div>
              <div className="w-px bg-zinc-100" />
              <div>
                <p className="text-4xl font-bold text-zinc-900">100%</p>
                <p className="text-[10px] text-zinc-400 tracking-[0.3em] uppercase mt-1.5">
                  Selección propia
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-7 pt-2">
            <p className="text-zinc-700 text-xl leading-relaxed font-light">
              Somos un equipo que cree en el poder de la ropa para expresar identidad. Cada pieza que ofrecemos pasa por un proceso de selección pensado para quienes valoran el detalle, la calidad y el estilo propio.
            </p>
            <p className="text-zinc-500 leading-relaxed">
              No vendemos tendencias pasajeras. Cuestionamos cada prenda. Buscamos materiales que duren, cortes que sienten bien y diseños que hablen por sí solos. Nuestra propuesta es simple: ropa honesta para personas con criterio.
            </p>
            <p className="text-zinc-500 leading-relaxed">
              Creemos que vestir bien no es un lujo ni una complicación. Es una decisión. Y nosotros estamos aquí para acompañarla con opciones que realmente valgan la pena.
            </p>
            <div className="pt-4">
              <a
                href="#polos"
                className="inline-flex items-center gap-3 text-zinc-900 text-[11px] tracking-[0.3em] uppercase font-medium group"
              >
                Ver catálogo
                <span className="w-8 h-px bg-zinc-900 group-hover:w-14 transition-all duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
