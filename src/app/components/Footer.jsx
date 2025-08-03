
export default function Footer() {
  return (
     <footer className="bg-[#0C0C1F] text-white px-6 py-10">
  <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
    {/* Logo & Description */}
    <div>
      <div className="text-orange-500 font-bold text-xl mb-2">🔥 Qualify.bot</div>
      <p className="text-sm text-gray-400 mb-4">
        AI voice automation platform for commercial loan brokers.
      </p>
      <div className="flex space-x-4 text-gray-400">
        <a href="#"><i className="fab fa-facebook-f" /></a>
        <a href="#"><i className="fab fa-twitter" /></a>
        <a href="#"><i className="fab fa-instagram" /></a>
        <a href="#"><i className="fab fa-github" /></a>
      </div>
    </div>

    {/* Links */}
    {[
      { title: "Product", links: ["Features", "How it Works", "Pricing", "FAQs"] },
      { title: "Resources", links: ["Documentation", "Case Studies", "Testimonials", "Blog"] },
      { title: "Company", links: ["About Us", "Careers", "Contact", "Privacy Policy"] },
    ].map((col, i) => (
      <div key={i}>
        <h3 className="font-semibold mb-3">{col.title}</h3>
        <ul className="text-sm text-gray-400 space-y-2">
          {col.links.map((link, j) => (
            <li key={j}><a href="#">{link}</a></li>
          ))}
        </ul>
      </div>
    ))}
  </div>

  {/* Bottom */}
  <div className="mt-10 border-t border-gray-800 pt-4 text-sm text-gray-500 text-center">
    <p>© 2025 Qualify.bot. All rights reserved.</p>
    <div className="mt-2 space-x-4 flex flex-wrap justify-center text-xs md:text-sm">
      <a href="#" className="hover:underline">Privacy Policy</a>
      <a href="#" className="hover:underline">Terms of Service</a>
      <a href="#" className="hover:underline">Cookie Policy</a>
    </div>
  </div>
</footer>

  );
}
