'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { categories } from '@/data/products'

const EXTRA_LINKS = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const allLinks = [
    ...categories.map(c => ({ label: c.label, href: `#${c.id}` })),
    ...EXTRA_LINKS,
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/60 to-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-white font-bold tracking-[0.28em] uppercase text-sm select-none"
        >
          Brisaboutick
        </a>

        <div className="hidden md:flex items-center gap-7">
          {allLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/55 hover:text-white text-[11px] tracking-[0.22em] uppercase transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden text-white p-1 -mr-1"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-black border-t border-white/10">
          {allLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex px-6 py-4 text-white/60 hover:text-white text-[11px] tracking-[0.22em] uppercase border-b border-white/[0.06] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
