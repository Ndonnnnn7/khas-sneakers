import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#1e1e1e] text-[#fff6ed] pt-20 pb-8 mt-auto border-t-[4px] border-[#ffa437] relative overflow-hidden">
      {/* MATCHING FONTS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Courier+Prime:wght@400;700&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Oswald:wght@400;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
      `}</style>

      {/* LAYERED TEXTURES */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Newspaper texture */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        {/* Fine grain */}
        <div
          className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: "120px 120px",
          }}
        />

        {/* Ink stains */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#ffa437] rounded-full blur-[120px] opacity-[0.05]"></div>
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-[#ffa437] rounded-full blur-[140px] opacity-[0.03]"></div>

        {/* Scratches */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(255,246,237,0.03) 2px,
              rgba(255,246,237,0.03) 3px
            )`,
          }}
        />
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-[3px] border-t-[3px] border-[#ffa437]/30"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-[3px] border-b-[3px] border-[#ffa437]/30"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* --- Top Section: Brand & Manifesto --- */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-start gap-12 mb-16 pb-12 relative">
          {/* Rough divider line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#ffa437]/30"
            style={{
              clipPath:
                "polygon(0 50%, 2% 20%, 5% 70%, 8% 40%, 12% 60%, 15% 30%, 20% 70%, 25% 40%, 30% 60%, 35% 30%, 40% 70%, 45% 40%, 50% 60%, 55% 30%, 60% 70%, 65% 40%, 70% 60%, 75% 30%, 80% 70%, 85% 40%, 90% 60%, 95% 30%, 98% 70%, 100% 50%)",
            }}
          />

          <div className="max-w-md">
            {/* Brand with Image Logo */}
            <div className="flex items-center gap-4 mb-6">
              
              {/* === LOGO IMAGE === */}
              {/* Pastikan '/logo.png' sesuai dengan nama file logo Anda di folder public */}
              <div className="relative w-16 h-16 md:w-20 md:h-20 bg-[#fff6ed] rounded-full flex items-center justify-center p-2 border-[3px] border-[#ffa437] shadow-[4px_4px_0px_0px_#ffa437]">
                <img 
                  src="/Logo.png" 
                  alt="Khas Sneakers Logo" 
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Teks KHAS.STUDIO tetap dipertahankan */}
              <h3
                className="text-4xl md:text-5xl font-black text-[#fff6ed] tracking-tighter"
                style={{
                  fontFamily: "'Anton', sans-serif",
                  textShadow: "3px 3px 0px rgba(255,164,55,0.3)",
                }}
              >
                KHAS<span className="text-[#ffa437]">.</span>SNEAKERS
              </h3>
            </div>

            {/* Manifesto box */}
            <div className="relative bg-[#1e1e1e] border-[3px] border-[#ffa437]/40 p-6 rounded-none shadow-[6px_6px_0px_0px_rgba(255,164,55,0.1)]">
              {/* Paper texture */}
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Accent bar */}
              <div
                className="absolute left-0 top-6 bottom-6 w-[4px] bg-[#ffa437]"
                style={{ clipPath: "polygon(0 0, 100% 3%, 100% 97%, 0 100%)" }}
              />

              <p
                className="text-sm md:text-base leading-relaxed text-[#fff6ed]/80 pl-6 relative z-10"
                style={{ fontFamily: "'Merriweather', Georgia, serif" }}
              >
                Mendefinisikan ulang langkah kaki lokal dengan desain autentik
                dan kenyamanan maksimal. Dibuat untuk mereka yang berani
                melangkah beda.
              </p>

              {/* Corner accent */}
              <div className="absolute bottom-2 right-2 w-4 h-4 bg-[#ffa437] opacity-30"></div>
            </div>
          </div>

          {/* Newsletter signup - Vintage ticket style */}
          <div className="lg:max-w-md w-full">
            <div className="bg-[#ffa437] border-[3px] border-[#1e1e1e] p-8 rounded-none relative overflow-hidden shadow-[6px_6px_0px_0px_rgba(255,246,237,0.2)]">
              {/* Paper texture */}
              <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Perforated edge effect */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[8px]"
                style={{
                  background:
                    "repeating-linear-gradient(0deg, #1e1e1e 0px, #1e1e1e 4px, transparent 4px, transparent 8px)",
                }}
              />

              <div className="relative z-10 pl-4">
                <h4
                  className="text-2xl font-black text-[#1e1e1e] mb-3 uppercase tracking-tight"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  Join The Movement
                </h4>
                <p
                  className="text-sm text-[#1e1e1e]/80 mb-6 font-bold uppercase tracking-wider"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  Get exclusive drops & stories
                </p>

                <form className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 px-4 py-3 bg-[#1e1e1e] text-[#fff6ed] border-[2px] border-[#1e1e1e] rounded-none text-sm font-bold placeholder:text-[#fff6ed]/40 focus:outline-none focus:border-[#fff6ed]"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#1e1e1e] text-[#ffa437] border-[2px] border-[#1e1e1e] rounded-none font-black uppercase text-sm hover:bg-[#fff6ed] hover:text-[#1e1e1e] transition-all duration-300 shadow-[3px_3px_0px_0px_rgba(255,246,237,0.3)]"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    Subscribe
                  </button>
                </form>
              </div>

              {/* Corner stamp */}
              <div className="absolute top-3 right-3 w-12 h-12 border-[2px] border-[#1e1e1e]/30 rounded-full transform rotate-12 flex items-center justify-center">
                <span className="text-xs font-black text-[#1e1e1e]/60">
                  EST
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* --- Middle Section: Navigation Grid --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-16">
          {/* Shop */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-[#ffa437]"></div>
              <h4
                className="text-[#ffa437] font-bold uppercase tracking-[0.3em] text-xs"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Shop
              </h4>
            </div>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/#collection"
                  className="group flex items-start gap-3 text-sm text-[#fff6ed]/70 hover:text-[#ffa437] transition-colors"
                  style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                >
                  <span
                    className="text-[#ffa437] font-bold"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    →
                  </span>
                  <span>New Arrivals</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/#collection"
                  className="group flex items-start gap-3 text-sm text-[#fff6ed]/70 hover:text-[#ffa437] transition-colors"
                  style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                >
                  <span
                    className="text-[#ffa437] font-bold"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    →
                  </span>
                  <span>Best Sellers</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/#collection"
                  className="group flex items-start gap-3 text-sm text-[#fff6ed]/70 hover:text-[#ffa437] transition-colors"
                  style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                >
                  <span
                    className="text-[#ffa437] font-bold"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    →
                  </span>
                  <span className="flex items-center gap-2">
                    Flash Sale
                    <span
                      className="bg-[#ffa437] text-[#1e1e1e] text-[9px] px-2 py-0.5 rounded-none font-black uppercase"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      Hot
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-[#ffa437]"></div>
              <h4
                className="text-[#ffa437] font-bold uppercase tracking-[0.3em] text-xs"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Support
              </h4>
            </div>
            <ul className="space-y-4">
              {["Track Order", "Size Guide", "Returns & Exchanges", "FAQ"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="flex items-start gap-3 text-sm text-[#fff6ed]/70 hover:text-[#ffa437] transition-colors"
                      style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                    >
                      <span
                        className="text-[#ffa437] font-bold"
                        style={{ fontFamily: "'Courier Prime', monospace" }}
                      >
                        →
                      </span>
                      <span>{item}</span>
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-[#ffa437]"></div>
              <h4
                className="text-[#ffa437] font-bold uppercase tracking-[0.3em] text-xs"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Company
              </h4>
            </div>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/#about"
                  className="flex items-start gap-3 text-sm text-[#fff6ed]/70 hover:text-[#ffa437] transition-colors"
                  style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                >
                  <span
                    className="text-[#ffa437] font-bold"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    →
                  </span>
                  <span>About Us</span>
                </Link>
              </li>
              {["Our Stores", "Careers"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="flex items-start gap-3 text-sm text-[#fff6ed]/70 hover:text-[#ffa437] transition-colors"
                    style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                  >
                    <span
                      className="text-[#ffa437] font-bold"
                      style={{ fontFamily: "'Courier Prime', monospace" }}
                    >
                      →
                    </span>
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-[#ffa437]"></div>
              <h4
                className="text-[#ffa437] font-bold uppercase tracking-[0.3em] text-xs"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Contact
              </h4>
            </div>
            <div className="space-y-5">
              <div className="flex items-start gap-3 group">
                <svg
                  className="w-5 h-5 text-[#ffa437] shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <p
                  className="text-sm leading-relaxed text-[#fff6ed]/70 group-hover:text-[#ffa437] transition-colors"
                  style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                >
                  Jl. Soekarno Hatta,
                  <br />
                  Malang, Jawa Timur 65141
                </p>
              </div>
              <div className="flex items-center gap-3 group">
                <svg
                  className="w-5 h-5 text-[#ffa437] shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:hello@khassneakers.id"
                  className="text-sm text-[#fff6ed]/70 group-hover:text-[#ffa437] transition-colors font-bold"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  hello@khassneakers.id
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* --- Bottom Section: Legal & Socials --- */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-6 relative">
          {/* Rough divider line */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] bg-[#ffa437]/20"
            style={{
              clipPath:
                "polygon(0 50%, 5% 20%, 10% 70%, 15% 40%, 20% 60%, 30% 30%, 40% 70%, 50% 40%, 60% 60%, 70% 30%, 80% 60%, 90% 40%, 95% 70%, 100% 50%)",
            }}
          />

          <p
            className="text-xs uppercase tracking-[0.2em] text-[#fff6ed]/50 font-bold"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            © {new Date().getFullYear()} Khas Studio. All rights reserved.
          </p>

          <div
            className="flex gap-6 text-xs font-bold text-[#fff6ed]/50"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            <a
              href="#"
              className="hover:text-[#ffa437] transition-colors uppercase tracking-wider"
            >
              Privacy
            </a>
            <span className="text-[#ffa437]">•</span>
            <a
              href="#"
              className="hover:text-[#ffa437] transition-colors uppercase tracking-wider"
            >
              Terms
            </a>
          </div>

          {/* Social Icons - Brutalist */}
          <div className="flex gap-3">
            <a
              href="#"
              className="w-10 h-10 bg-[#1e1e1e] border-[2px] border-[#ffa437]/50 rounded-none flex items-center justify-center text-[#ffa437] hover:bg-[#ffa437] hover:text-[#1e1e1e] hover:border-[#ffa437] transition-all duration-300 shadow-[2px_2px_0px_0px_rgba(255,164,55,0.3)] hover:shadow-[3px_3px_0px_0px_rgba(255,164,55,0.5)] hover:-translate-y-0.5 group"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-[#1e1e1e] border-[2px] border-[#ffa437]/50 rounded-none flex items-center justify-center text-[#ffa437] hover:bg-[#ffa437] hover:text-[#1e1e1e] hover:border-[#ffa437] transition-all duration-300 shadow-[2px_2px_0px_0px_rgba(255,164,55,0.3)] hover:shadow-[3px_3px_0px_0px_rgba(255,164,55,0.5)] hover:-translate-y-0.5 group"
              aria-label="Twitter"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;