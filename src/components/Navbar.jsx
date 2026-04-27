import { useState, useEffect } from 'react'

const BASE = 'http://kingdomhotelandwaterpark.com'

export default function Navbar({ onGoAdmin }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-2xl backdrop-blur-sm bg-navy/95' : 'bg-navy'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href={`${BASE}/`}
            className="flex flex-col leading-tight group"
            aria-label="Kingdom Hotel & Water Park - Home"
          >
            <span className="font-playfair font-bold text-2xl md:text-3xl text-gold group-hover:text-gold-light transition-colors duration-200">
              Kingdom
            </span>
            <span className="text-[10px] md:text-xs text-white/50 font-outfit tracking-widest uppercase -mt-0.5">
              Hotel &amp; Water Park
            </span>
          </a>

          {/* Page label + admin link */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse" />
              <span className="font-outfit text-sm font-medium text-white/80 tracking-wide">
                Water Park Reviews
              </span>
            </div>
            {onGoAdmin && (
              <button
                onClick={onGoAdmin}
                className="font-outfit text-xs text-white/25 hover:text-white/60 transition-colors duration-200 border border-white/10 hover:border-white/30 px-2.5 py-1 rounded-lg"
              >
                Admin
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
