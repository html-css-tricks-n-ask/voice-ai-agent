// components/Contact.jsx
export default function Contact() {
  return (
  <section id="contact" className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center">
  <div className="max-w-6xl mx-auto">
    <p className="text-sm text-orange-500 font-semibold mb-2">Enterprise Solution</p>
    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
      Ready to Transform Your Brokerage?
    </h2>
    <p className="text-gray-500 text-base sm:text-lg mb-10 sm:mb-12">
      Join leading commercial loan brokers who’ve transformed their lead qualification<br className="hidden sm:block" />
      and loan onboarding process with our enterprise AI solution.
    </p>

    {/* Card */}
    <div className="bg-[#FFF4EC] rounded-2xl px-6 py-8 sm:p-10 shadow-lg max-w-4xl mx-auto text-left">
      <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 text-center">
        Schedule Your Personal Demo
      </h3>
      <p className="text-gray-600 text-sm sm:text-base mb-6 sm:mb-8 text-center">
        Meet with our founders to see how Qualify.bot can be customized for your specific needs.
        Get a tailored solution that scales with your business.
      </p>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 sm:mb-8">
        {[
          ['⚡', 'Unlimited AI Voice Calls', 'No limits on automation capacity'],
          ['🔒', 'Enterprise Security', 'Bank-grade security & compliance'],
          ['👨‍💼', 'Dedicated Support Team', 'Personal account manager & 24/7 support'],
          ['🔗', 'Custom Integrations', 'Seamless integration with your existing tools'],
        ].map(([icon, title, desc], idx) => (
          <div
            key={idx}
            className="bg-white p-4 rounded-lg border text-sm text-gray-700 flex items-start gap-3"
          >
            <span className="text-orange-500 text-xl">{icon}</span>
            <div>
              <strong>{title}</strong><br />
              {desc}
            </div>
          </div>
        ))}
      </div>

      {/* Button + info */}
      <div className="text-center">
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3 rounded-lg mx-auto text-sm sm:text-base">
          📅 Book Demo with Founders
        </button>
        <p className="text-gray-500 text-xs sm:text-sm mt-2">
          ⏱ 30-minute session • No commitment required • Direct access to our founding team
        </p>
      </div>
    </div>

    {/* Bottom Text */}
    <p className="text-sm text-gray-500 mt-8">
      Trusted by commercial loan brokers processing $100M+ annually
    </p>
    <p className="text-xs text-gray-400 mt-1">
      SOC 2 Compliant • GDPR Ready • 99.9% Uptime
    </p>
  </div>
</section>
  )
}
