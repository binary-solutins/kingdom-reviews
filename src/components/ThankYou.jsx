export default function ThankYou() {
  return (
    <div className="section-card text-center py-16 px-8 flex flex-col items-center gap-6">
      {/* Confetti emoji */}
      <div className="text-7xl animate-float">🎉</div>

      {/* Heading */}
      <div>
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-3">
          Thank You!
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyan-accent to-gold mx-auto rounded-full" />
      </div>

      {/* Message */}
      <div className="max-w-md">
        <p className="font-outfit text-lg text-navy/70 leading-relaxed">
          Your review has been successfully submitted. We genuinely appreciate you
          taking the time to share your experience at Kingdom Water Park.
        </p>
      </div>

      {/* Sub-message */}
      <div className="flex items-center gap-2 bg-cyan-accent/10 border border-cyan-accent/30 rounded-xl px-6 py-3">
        <span className="text-cyan-accent text-lg">💙</span>
        <p className="font-outfit text-sm text-navy/70">
          Your feedback helps us create better experiences for every visitor.
        </p>
      </div>

      {/* CTA */}
      <a
        href="http://kingdomhotelandwaterpark.com/water-park"
        id="back-to-waterpark-btn"
        className="inline-flex items-center gap-2 mt-2 px-8 py-4 rounded-2xl font-outfit font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
        style={{ background: 'linear-gradient(135deg, #0ea5c9 0%, #06182e 100%)' }}
      >
        🌊 Back to Water Park
      </a>

      {/* Social share nudge */}
      <p className="font-outfit text-xs text-navy/40 mt-2">
        Love Kingdom Water Park? Share your experience with friends!
      </p>
    </div>
  )
}
