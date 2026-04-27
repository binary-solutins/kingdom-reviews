export default function Hero() {
  return (
    <section
      className="relative bg-navy pt-16 md:pt-20 overflow-hidden"
      aria-label="Page hero"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-cyan-accent/10 blur-[100px]" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-gold/5 blur-[80px]" />
      </div>

      {/* Stars decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white/30 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-16 md:py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="animate-pulse-slow inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent/20 border border-cyan-accent/40 text-cyan-light text-sm font-outfit font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-cyan-accent animate-ping" />
            Kingdom Water Park
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
          Share Your{' '}
          <span className="text-gold italic">Experience</span>
        </h1>

        {/* Subtitle */}
        <p className="font-outfit text-lg md:text-xl text-white/60 mb-8 max-w-xl mx-auto leading-relaxed">
          Help fellow visitors by reviewing your water park visit
        </p>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center justify-center gap-2 text-sm font-outfit">
            <li>
              <a
                href="http://kingdomhotelandwaterpark.com/"
                className="text-white/50 hover:text-gold transition-colors duration-200"
              >
                Home
              </a>
            </li>
            <li className="text-white/30">›</li>
            <li>
              <a
                href="http://kingdomhotelandwaterpark.com/water-park"
                className="text-white/50 hover:text-gold transition-colors duration-200"
              >
                Water Park
              </a>
            </li>
            <li className="text-white/30">›</li>
            <li className="text-gold font-medium">Write a Review</li>
          </ol>
        </nav>
      </div>

      {/* Wave SVG */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16 md:h-20 block"
          aria-hidden="true"
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#f4f8fc"
          />
        </svg>
      </div>
    </section>
  )
}
