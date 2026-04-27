const BASE = 'http://kingdomhotelandwaterpark.com'

const quickLinks = [
  { label: 'Home', href: `${BASE}/` },
  { label: 'Rooms & Suites', href: `${BASE}/rooms` },
  { label: 'Banquet Hall', href: `${BASE}/banquet` },
  { label: 'Gallery', href: `${BASE}/gallery` },
  { label: 'Water Park', href: `${BASE}/water-park` },
  { label: 'Write a Review', href: '#' },
  { label: 'About Us', href: `${BASE}/about` },
  { label: 'Contact Us', href: `${BASE}/contact` },
]

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

function YoutubeIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy border-t border-white/10" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <div>
              <span className="font-playfair font-bold text-3xl text-gold block">Kingdom</span>
              <span className="font-outfit text-xs text-white/40 uppercase tracking-widest">
                Hotel &amp; Water Park
              </span>
            </div>
            <p className="font-outfit text-sm text-white/50 leading-relaxed max-w-xs">
              A premium resort destination offering world-class hospitality, luxury accommodations,
              and an exciting water park for families and travelers.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-2">
              <a
                href="https://facebook.com/kingdomhotelandwaterpark"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kingdom on Facebook"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-cyan-accent transition-colors duration-200 flex items-center justify-center text-white"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://instagram.com/kingdomhotelandwaterpark"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kingdom on Instagram"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-cyan-accent transition-colors duration-200 flex items-center justify-center text-white"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://youtube.com/@kingdomhotelandwaterpark"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kingdom on YouTube"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-cyan-accent transition-colors duration-200 flex items-center justify-center text-white"
              >
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-playfair font-semibold text-white text-lg mb-5">Quick Links</h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-outfit text-sm text-white/50 hover:text-gold transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="text-cyan-accent text-xs">›</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-playfair font-semibold text-white text-lg mb-5">Get In Touch</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <span className="text-cyan-accent mt-0.5 text-base flex-shrink-0">📞</span>
                <div className="flex flex-col gap-0.5">
                  <a
                    href="tel:+919876543210"
                    className="font-outfit text-sm text-white/70 hover:text-gold transition-colors duration-200"
                  >
                    +91 98765 43210
                  </a>
                  <a
                    href="tel:+919876543211"
                    className="font-outfit text-sm text-white/70 hover:text-gold transition-colors duration-200"
                  >
                    +91 98765 43211
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-accent mt-0.5 text-base flex-shrink-0">✉️</span>
                <a
                  href="mailto:info@kingdomhotelandwaterpark.com"
                  className="font-outfit text-sm text-white/70 hover:text-gold transition-colors duration-200 break-all"
                >
                  info@kingdomhotelandwaterpark.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-accent mt-0.5 text-base flex-shrink-0">📍</span>
                <address className="font-outfit text-sm text-white/70 not-italic leading-relaxed">
                  Kingdom Hotel &amp; Water Park,<br />
                  Highway Road, Near City Centre,<br />
                  India
                </address>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-outfit text-xs text-white/30">
            © {year} Kingdom Hotel &amp; Water Park. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`${BASE}/privacy`}
              className="font-outfit text-xs text-white/30 hover:text-white/60 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <span className="text-white/20">·</span>
            <a
              href={`${BASE}/terms`}
              className="font-outfit text-xs text-white/30 hover:text-white/60 transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
