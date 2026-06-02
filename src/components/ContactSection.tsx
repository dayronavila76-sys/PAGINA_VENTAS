import { Mail, MessageCircle } from 'lucide-react'
import { EMAIL, INSTAGRAM_HANDLE, WHATSAPP_NUMBER } from '@/data/products'

export function ContactSection() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola! Quiero hacer una consulta sobre el catálogo de Brisaboutick.')}`
  const instagramUrl = `https://instagram.com/${INSTAGRAM_HANDLE}`

  return (
    <section id="contacto" className="py-28 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase mb-5 block">
            ¿Listo para comprar?
          </span>
          <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold text-white tracking-tight leading-[0.9] mb-6">
            Contáctanos
          </h2>
          <p className="text-zinc-500 max-w-sm mx-auto leading-relaxed text-sm">
            Realizamos ventas a través de nuestros canales directos. Escríbenos y te respondemos a la brevedad.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-5 p-10 border border-white/10 hover:border-white/25 hover:bg-white/[0.03] transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-full border border-white/15 group-hover:border-white/35 flex items-center justify-center transition-colors">
              <MessageCircle size={18} className="text-white" />
            </div>
            <div className="text-center">
              <p className="text-white text-[10px] tracking-[0.3em] uppercase font-medium mb-1.5">
                WhatsApp
              </p>
              <p className="text-zinc-600 text-xs">Escríbenos directo</p>
            </div>
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-5 p-10 border border-white/10 hover:border-white/25 hover:bg-white/[0.03] transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-full border border-white/15 group-hover:border-white/35 flex items-center justify-center transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </div>
            <div className="text-center">
              <p className="text-white text-[10px] tracking-[0.3em] uppercase font-medium mb-1.5">
                Instagram
              </p>
              <p className="text-zinc-600 text-xs">@{INSTAGRAM_HANDLE}</p>
            </div>
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="group flex flex-col items-center gap-5 p-10 border border-white/10 hover:border-white/25 hover:bg-white/[0.03] transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-full border border-white/15 group-hover:border-white/35 flex items-center justify-center transition-colors">
              <Mail size={18} className="text-white" />
            </div>
            <div className="text-center">
              <p className="text-white text-[10px] tracking-[0.3em] uppercase font-medium mb-1.5">
                Email
              </p>
              <p className="text-zinc-600 text-xs break-all">{EMAIL}</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
