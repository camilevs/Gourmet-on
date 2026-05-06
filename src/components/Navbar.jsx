import { useState, useEffect } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'

const links = [
  { label: 'Início',          href: '#hero'         },
  { label: 'Benefícios',      href: '#beneficios'   },
  { label: 'Cardápio',        href: '#cardapio'     },
  { label: 'Depoimentos',     href: '#depoimentos'  },
  { label: 'Contato',         href: '#contato'      },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-dark/90 backdrop-blur-md shadow-lg opacity-100'
          : 'bg-transparent opacity-80'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="font-display text-2xl font-black text-white">
          Gourmet<span className="text-brand-orange">On</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-gray-300 hover:text-brand-orange transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <a
          href="#contato"
          className="hidden md:inline-block bg-brand-orange text-white text-sm font-semibold px-5 py-2 rounded-full hover:brightness-110 transition"
        >
          Baixar App
        </a>

        {/* Hamburger mobile */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <FaXmark size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-brand-card border-t border-brand-muted px-6 py-4 flex flex-col gap-4 animate-fade-up">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-brand-orange font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="mt-2 bg-brand-orange text-white text-sm font-semibold px-5 py-2 rounded-full text-center"
          >
            Baixar App
          </a>
        </div>
      )}
    </nav>
  )
}
