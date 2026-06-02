import { categories, INSTAGRAM_HANDLE } from '@/data/products'

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/[0.08] py-14 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">
          <div>
            <p className="text-white font-bold tracking-[0.28em] uppercase text-sm mb-2">
              Brisaboutick
            </p>
            <p className="text-zinc-600 text-xs leading-relaxed max-w-[180px]">
              Moda urbana con identidad. Prendas que expresan quién eres.
            </p>
          </div>

          <div className="flex gap-14">
            <div>
              <p className="text-zinc-600 text-[9px] tracking-[0.35em] uppercase mb-4">
                Catálogo
              </p>
              <ul className="space-y-2.5">
                {categories.map(cat => (
                  <li key={cat.id}>
                    <a
                      href={`#${cat.id}`}
                      className="text-zinc-400 hover:text-white text-xs transition-colors"
                    >
                      {cat.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-zinc-600 text-[9px] tracking-[0.35em] uppercase mb-4">
                Contacto
              </p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white text-xs transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    className="text-zinc-400 hover:text-white text-xs transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="#nosotros"
                    className="text-zinc-400 hover:text-white text-xs transition-colors"
                  >
                    Nosotros
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-7 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-zinc-700 text-xs">
            © 2026 Brisaboutick. Todos los derechos reservados.
          </p>
          <p className="text-zinc-800 text-[9px] tracking-[0.4em] uppercase">
            Moda Urbana · Perú
          </p>
        </div>
      </div>
    </footer>
  )
}
