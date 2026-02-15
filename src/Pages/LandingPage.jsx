import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Sparkles, Zap, Star } from "lucide-react";

const MarqueeColumn = ({ images, direction = "top", speed = 20 }) => {
  return (
    <div className="flex flex-col gap-6 relative overflow-hidden h-[120vh] opacity-[0.12] hover:opacity-[0.25] transition-all duration-1000 ease-out">
      <motion.div
        animate={{ y: direction === "top" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ repeat: Infinity, duration: speed, ease: "linear" }}
        className="flex flex-col gap-6"
      >
        {[...images, ...images].map((img, i) => (
          <div
            key={i}
            className="w-full h-64 md:h-80 rounded-none overflow-hidden bg-[#2a2a2a]/10 border-[3px] border-[#1a1a1a]/15 shadow-md relative group transform rotate-2 group-hover:rotate-0 transition-all duration-700"
          >
            <img
              src={img}
              alt="shoe"
              className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700 scale-110 group-hover:scale-100"
            />
            {/* Vintage photo border effect */}
            <div className="absolute inset-0 border-[8px] border-[#e8dcc8]/40 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/40 via-transparent to-transparent"></div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const LandingPage = () => {
  const col1 = [
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
    "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600",
  ];
  const col2 = [
    "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
    "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600",
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
  ];
  const col3 = [
    "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=600",
    "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600",
    "https://images.unsplash.com/photo-1612902376476-8a6c3b2c7c3d?w=600",
  ];

  const scrollToCollection = (e) => {
    e.preventDefault();
    const section = document.getElementById("collection");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative bg-[#e8dcc8] text-[#1a1a1a] min-h-screen selection:bg-[#d4864a] selection:text-white overflow-hidden">
      {/* FONT IMPORTS - Matching About.jsx style */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Courier+Prime:wght@400;700&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Oswald:wght@400;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Roboto+Condensed:wght@700&display=swap');
        
        * {
          font-family: 'Merriweather', Georgia, serif;
        }

        /* Animated noise texture */
        @keyframes noise {
          0%, 100% { transform: translate(0, 0) }
          10% { transform: translate(-5%, -5%) }
          20% { transform: translate(-10%, 5%) }
          30% { transform: translate(5%, -10%) }
          40% { transform: translate(-5%, 15%) }
          50% { transform: translate(-10%, 5%) }
          60% { transform: translate(15%, 0%) }
          70% { transform: translate(0%, 10%) }
          80% { transform: translate(-15%, 0%) }
          90% { transform: translate(10%, 5%) }
        }

        .noise-texture {
          animation: noise 8s steps(10) infinite;
        }

        /* Ink bleed effect */
        @keyframes inkBleed {
          0%, 100% { filter: blur(0px) }
          50% { filter: blur(0.5px) }
        }
      `}</style>

      {/* LAYERED PAPER TEXTURE BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Base paper color */}
        <div className="absolute inset-0 bg-[#e8dcc8]"></div>

        {/* Old paper texture */}
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' seed='2' /%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        {/* Coffee stains */}
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-[#d4b896] rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-[#c9a571] rounded-full blur-[120px] opacity-15"></div>
        <div className="absolute top-2/3 right-1/4 w-48 h-48 bg-[#d4864a] rounded-full blur-[80px] opacity-10"></div>

        {/* Fine grain */}
        <div
          className="absolute inset-0 opacity-[0.08] noise-texture"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: "120px 120px",
          }}
        />

        {/* Vintage edge darkening */}
        <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]"></div>

        {/* Scratched texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(0,0,0,0.03) 2px,
              rgba(0,0,0,0.03) 3px
            ), repeating-linear-gradient(
              180deg,
              transparent,
              transparent 3px,
              rgba(0,0,0,0.02) 3px,
              rgba(0,0,0,0.02) 4px
            )`,
          }}
        />
      </div>

      {/* FLOATING INK BLOTS */}
      <div className="fixed inset-0 pointer-events-none z-1 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 120, -80, 0],
            y: [0, -100, 60, 0],
            rotate: [0, 45, -30, 0],
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] opacity-[0.05]"
          style={{
            background: `radial-gradient(circle, rgba(212,134,74,0.6) 0%, transparent 70%)`,
            filter: "blur(60px)",
          }}
        />
        <motion.div
          animate={{
            x: [0, -100, 150, 0],
            y: [0, 80, -120, 0],
            rotate: [0, -60, 40, 0],
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 10,
          }}
          className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] opacity-[0.04]"
          style={{
            background: `radial-gradient(circle, rgba(201,165,113,0.6) 0%, transparent 70%)`,
            filter: "blur(50px)",
          }}
        />
      </div>

      {/* BACKGROUND MARQUEE with vintage photo effect */}
      <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-4 gap-6 px-4 -rotate-6 scale-110 z-0 pointer-events-none">
        <MarqueeColumn images={col1} direction="top" speed={40} />
        <div className="hidden lg:block">
          <MarqueeColumn images={col2} direction="bottom" speed={55} />
        </div>
        <MarqueeColumn images={col3} direction="top" speed={45} />
        <div className="hidden md:block">
          <MarqueeColumn images={col1} direction="bottom" speed={60} />
        </div>
      </div>

      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#e8dcc8] via-[#e8dcc8]/96 to-[#e8dcc8]/98 z-0" />

      {/* HERO CONTENT */}
      <section className="relative z-10 w-full min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24 md:pt-16 pb-8">

        {/* MASSIVE TYPOGRAPHY - Vintage Poster Style */}
        <div className="relative pointer-events-auto select-none flex flex-col justify-center flex-grow max-w-7xl mx-auto w-full mt-8 md:mt-24">
          {/* KHAS - Main text with vintage effect */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            {/* Multiple shadow layers for depth */}
            <h1
              className="absolute text-[24vw] md:text-[20vw] leading-[0.75] font-black text-[#d4864a] tracking-tighter opacity-[0.12] translate-x-3 translate-y-3 blur-[2px] pointer-events-none"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              KHAS
            </h1>
            {/* Main text with text-shadow for 3D effect */}
            <h1
              className="relative text-[24vw] md:text-[20vw] leading-[0.75] font-black text-[#1a1a1a] tracking-tighter"
              style={{
                fontFamily: "'Anton', sans-serif",
                textShadow:
                  "4px 4px 0px rgba(0,0,0,0.2), 2px 2px 0px rgba(212,134,74,0.3)",
              }}
            >
              KHAS
            </h1>
            {/* Distressed overlay */}
            <div
              className="absolute inset-0 opacity-[0.02] mix-blend-multiply pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />
          </motion.div>

          {/* EST 2026 Badge & SUPPLY text */}
          <div className="relative z-20 flex items-end pl-2 md:pl-8 -mt-[10vw] md:-mt-[7vw] pt-[10vw] md:pt-[8vw]">
            {/* Vintage Stamp Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: -8 }}
              transition={{
                delay: 0.5,
                duration: 1,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="absolute left-4 md:left-12 bottom-0 md:bottom-4 z-30 w-[22vw] h-[18vw] max-w-[120px] max-h-[90px] md:max-w-[140px] md:max-h-[100px] bg-[#d4864a] flex flex-col items-center justify-center border-[4px] border-[#1a1a1a] shadow-[6px_6px_0px_0px_rgba(26,26,26,0.4)] hover:-translate-y-1 hover:rotate-0 transition-all duration-500"
            >
              {/* Stamp texture */}
              <div
                className="absolute inset-0 opacity-[0.1]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' /%3E%3C/filter%3E%3Crect width='50' height='50' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
              />
              {/* Inner border */}
              <div className="absolute inset-[6px] border-[2px] border-[#1a1a1a]/30"></div>

              <span
                className="text-sm md:text-lg font-bold text-[#1a1a1a] leading-tight tracking-[0.25em]"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                EST.
              </span>
              <span
                className="text-sm md:text-lg font-bold text-[#1a1a1a] leading-tight tracking-widest"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                2026
              </span>

              {/* Distressed corners */}
              <div className="absolute -top-1 -left-1 w-3 h-3 bg-[#1a1a1a] opacity-40"></div>
              <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#1a1a1a] opacity-50"></div>
            </motion.div>

            {/* SUPPLY - Serif Italic with outline */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="relative z-20 ml-[22vw] md:ml-[160px]"
            >
              {/* Shadow layer */}
              <h1
                className="absolute text-[16vw] md:text-[14vw] leading-[0.75] font-bold italic text-[#d4864a] tracking-[-0.02em] opacity-[0.12] translate-x-3 translate-y-3 blur-[2px] pointer-events-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                SUPPLY.
              </h1>

              {/* Outline stroke for contrast */}
              <h1
                className="relative text-[16vw] md:text-[14vw] leading-[0.75] font-bold italic text-[#1a1a1a] tracking-[-0.02em]"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  WebkitTextStroke: "5px #e8dcc8",
                  textShadow: "3px 3px 0px rgba(0,0,0,0.15)",
                }}
              >
                SUPPLY.
              </h1>
              {/* Main text on top */}
              <h1
                className="absolute inset-0 text-[16vw] md:text-[14vw] leading-[0.75] font-bold italic text-[#1a1a1a] tracking-[-0.02em]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                SUPPLY.
              </h1>

              {/* Rough underline accent */}
              <div
                className="absolute -bottom-4 left-0 right-20 h-[4px] bg-[#d4864a] opacity-60"
                style={{
                  clipPath:
                    "polygon(0 50%, 5% 20%, 10% 70%, 15% 40%, 20% 60%, 30% 30%, 40% 70%, 50% 40%, 60% 60%, 70% 30%, 80% 60%, 90% 40%, 95% 70%, 100% 50%)",
                }}
              />
            </motion.div>
          </div>
        </div>

        {/* BOTTOM AREA - Vintage Card & Bold CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16 md:mt-12 items-end pointer-events-auto max-w-7xl mx-auto w-full border-t-[3px] border-[#1a1a1a]/15 pt-8"
          style={{
            borderImage:
              "repeating-linear-gradient(90deg, #1a1a1a 0px, #1a1a1a 8px, transparent 8px, transparent 16px) 3",
          }}
        >
          {/* Manifesto Card - Vintage Postcard Style */}
          <div className="md:col-span-5 relative group">
            <div className="relative bg-[#f5eee0] rounded-none p-8 border-[4px] border-[#1a1a1a] shadow-[8px_8px_0px_0px_rgba(26,26,26,0.2)] hover:shadow-[10px_10px_0px_0px_rgba(212,134,74,0.4)] transition-all duration-500 hover:-translate-y-1 overflow-hidden">
              {/* Paper texture */}
              <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Stamp corner */}
              <div className="absolute top-4 right-4 w-16 h-16 border-[3px] border-[#d4864a]/30 flex items-center justify-center transform rotate-12">
                <Sparkles size={24} className="text-[#d4864a]/50" />
              </div>

              {/* Rough edge accent */}
              <div
                className="absolute left-0 top-8 bottom-8 w-[4px] bg-[#d4864a]"
                style={{ clipPath: "polygon(0 0, 100% 3%, 100% 97%, 0 100%)" }}
              />

              <div className="relative z-10 pl-6">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-[3px] bg-[#d4864a]"
                    style={{
                      clipPath: "polygon(0 50%, 30% 20%, 60% 80%, 100% 50%)",
                    }}
                  />
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#3a3a3a]"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    The Manifesto
                  </span>
                </div>

                <p
                  className="text-lg md:text-xl font-normal leading-relaxed text-[#1a1a1a] mb-6"
                  style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                >
                  Bukan sekadar alas kaki. Ini adalah dialog murni antara
                  kenyamanan teknis dan karakter jalanan yang autentik.
                </p>

                {/* Vintage badges */}
                <div className="flex flex-wrap gap-3 mt-6">
                  <div className="px-4 py-2 bg-[#1a1a1a] border-[2px] border-[#1a1a1a] shadow-[3px_3px_0px_0px_rgba(212,134,74,0.4)]">
                    <span
                      className="text-xs text-[#e8dcc8] font-bold uppercase tracking-wider"
                      style={{ fontFamily: "'Courier Prime', monospace" }}
                    >
                      PREMIUM QUALITY
                    </span>
                  </div>
                  <div className="px-4 py-2 bg-[#d4864a] border-[2px] border-[#1a1a1a] shadow-[3px_3px_0px_0px_rgba(26,26,26,0.3)]">
                    <span
                      className="text-xs text-[#1a1a1a] font-bold uppercase tracking-wider"
                      style={{ fontFamily: "'Courier Prime', monospace" }}
                    >
                      URBAN DESIGN
                    </span>
                  </div>
                </div>
              </div>

              {/* Distressed corner */}
              <div className="absolute bottom-3 left-3 w-6 h-6 bg-[#d4864a] opacity-30"></div>
            </div>
          </div>

          {/* GIANT CTA BUTTON - Brutalist + Vintage */}
          <div className="md:col-span-7 flex justify-start md:justify-end">
            <button
              onClick={scrollToCollection}
              className="group relative w-full md:w-auto bg-[#1a1a1a] text-[#e8dcc8] h-28 md:h-36 px-10 md:px-14 lg:px-20 rounded-none flex items-center justify-between gap-10 overflow-hidden hover:bg-[#d4864a] transition-all duration-700 shadow-[10px_10px_0px_0px_rgba(212,134,74,0.5)] hover:shadow-[12px_12px_0px_0px_rgba(26,26,26,0.5)] hover:-translate-y-2 hover:translate-x-1 cursor-pointer border-[4px] border-[#1a1a1a]"
            >
              {/* Texture overlay */}
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Animated scanline */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#e8dcc8]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

              <div className="flex flex-col relative z-10 text-left">
                <span
                  className="text-[10px] font-bold uppercase text-[#e8dcc8]/60 group-hover:text-[#1a1a1a]/70 transition-colors tracking-[0.25em] mb-2"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  Explore Archive
                </span>
                <span
                  className="text-5xl md:text-6xl lg:text-7xl font-black uppercase group-hover:text-[#1a1a1a] transition-colors tracking-[-0.02em]"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    textShadow: "3px 3px 0px rgba(0,0,0,0.2)",
                  }}
                >
                  SHOP NOW
                </span>
              </div>

              <div className="relative bg-[#d4864a] p-5 md:p-6 border-[3px] border-[#1a1a1a] group-hover:bg-[#1a1a1a] group-hover:border-[#d4864a] group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                <ArrowRight
                  size={36}
                  strokeWidth={3}
                  className="text-[#1a1a1a] group-hover:text-[#d4864a] group-hover:translate-x-1 transition-all duration-500"
                />
              </div>

              {/* Corner accent */}
              <div className="absolute top-2 left-2 w-4 h-4 border-l-[3px] border-t-[3px] border-[#d4864a] opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r-[3px] border-b-[3px] border-[#d4864a] opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
            </button>
          </div>
        </motion.div>

        {/* Scroll Indicator (Mobile) - Vintage Style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-[#3a3a3a] md:hidden pointer-events-none"
        >
          <span
            className="text-[9px] font-bold uppercase tracking-[0.3em]"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Scroll
          </span>
          <div
            className="w-[3px] h-14 bg-gradient-to-b from-[#d4864a] via-[#d4864a] to-transparent"
            style={{ clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0% 100%)" }}
          />
          <ArrowDown
            size={18}
            className="animate-bounce text-[#1a1a1a]"
            strokeWidth={2.5}
          />
        </motion.div>
      </section>
    </div>
  );
};

export default LandingPage;
