import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, MapPin, Sparkles, Zap, Award } from "lucide-react";

// --- KOMPONEN KARTU HORIZONTAL PREMIUM ---
const HorizontalCard = ({ title, subtitle, img, num, color }) => {
  return (
    <div className="group relative h-[65vh] md:h-[75vh] w-[88vw] md:w-[42vw] flex-shrink-0 overflow-hidden rounded-[2.5rem] transition-all duration-700 hover:-translate-y-2 hover:rotate-[0.5deg]">
      {/* Textured background layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#0a0a0a]"></div>

        {/* Paper texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Scratched texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.03) 2px,
              rgba(255,255,255,0.03) 3px
            ), repeating-linear-gradient(
              180deg,
              transparent,
              transparent 3px,
              rgba(255,255,255,0.02) 3px,
              rgba(255,255,255,0.02) 4px
            )`,
          }}
        />
      </div>

      {/* Background Image dengan efek torn edge */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-transparent to-[#0a0a0a] z-10"></div>
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover opacity-20 group-hover:scale-105 group-hover:opacity-35 transition-all duration-[2s] ease-out mix-blend-luminosity"
        />

        {/* Torn paper edge effect */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: `linear-gradient(135deg, 
              rgba(10,10,10,0.95) 0%, 
              rgba(10,10,10,0.7) 40%, 
              transparent 70%
            )`,
          }}
        />

        {/* Ink splatter texture */}
        <div
          className="absolute bottom-0 right-0 w-[60%] h-[60%] opacity-[0.08] group-hover:opacity-[0.15] transition-opacity duration-700"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 70%, rgba(255,164,55,0.4) 0%, transparent 50%),
                             radial-gradient(circle at 70% 30%, rgba(255,107,53,0.3) 0%, transparent 60%)`,
          }}
        />
      </div>

      {/* Rough border effect */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <div className="absolute inset-0 border-[2px] border-[#1a1a1a] rounded-[2.5rem] group-hover:border-[#d4864a] transition-colors duration-700"></div>
        <div
          className="absolute inset-[8px] border border-[#2a2a2a]/40 rounded-[2.3rem]"
          style={{
            boxShadow: `inset 0 0 30px rgba(0,0,0,0.5), 
                       0 0 0 1px rgba(255,164,55,0.1)`,
          }}
        />
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 z-10 p-8 md:p-12 flex flex-col justify-between">
        {/* Top Section: Number & Badge */}
        <div className="flex justify-between items-start">
          {/* Large Number dengan stempel effect */}
          <div className="relative">
            <span
              className="text-[9rem] md:text-[11rem] font-black leading-none select-none"
              style={{
                fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                color: "#ffa437",
                opacity: 0.15,
                textShadow: "3px 3px 0px rgba(0,0,0,0.3)",
                transform: "rotate(-8deg)",
                display: "inline-block",
                letterSpacing: "-0.05em",
              }}
            >
              {num}
            </span>
          </div>

          {/* Star Badge dengan distressed effect */}
          <motion.div
            whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div
              className="p-4 border-[3px] border-[#ffa437] rounded-none bg-[#0a0a0a] shadow-[4px_4px_0px_0px_rgba(255,164,55,0.4)] group-hover:shadow-[6px_6px_0px_0px_rgba(255,164,55,0.6)] transition-all duration-300"
              style={{ transform: "rotate(12deg)" }}
            >
              <Star
                size={24}
                fill="#ffa437"
                className="text-[#ffa437]"
                strokeWidth={2.5}
              />
            </div>
            {/* Distressed corners */}
            <div className="absolute -top-1 -left-1 w-3 h-3 bg-[#ffa437] opacity-30"></div>
            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#ffa437] opacity-40"></div>
          </motion.div>
        </div>

        {/* Bottom Section: Text Content */}
        <div className="relative space-y-6">
          {/* Rough underline accent */}
          <div
            className="absolute -left-6 top-0 w-1 h-full bg-gradient-to-b from-[#ffa437] via-[#ffa437] to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              clipPath: "polygon(0 0, 100% 3%, 100% 97%, 0 100%)",
            }}
          />

          {/* Subtitle dengan typewriter font */}
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-[#ffa437]/10 backdrop-blur-sm border border-[#ffa437]/40 rounded-none group-hover:bg-[#ffa437]/20 transition-all duration-500 shadow-[2px_2px_0px_0px_rgba(255,164,55,0.3)]">
            <div className="w-2 h-2 bg-[#ffa437] rounded-none"></div>
            <h3
              className="text-xs md:text-sm font-bold tracking-[0.35em] uppercase text-[#ffa437]"
              style={{
                fontFamily: "'Courier Prime', 'Courier New', monospace",
              }}
            >
              {subtitle}
            </h3>
          </div>

          {/* Main Title dengan hand-drawn feel */}
          <div className="relative">
            <h2
              className="text-4xl md:text-6xl lg:text-7xl font-black text-[#faf7f2] leading-[0.85] group-hover:translate-x-1 transition-all duration-500 tracking-tight"
              style={{
                fontFamily: "'Anton', 'Impact', sans-serif",
                textShadow:
                  "4px 4px 0px rgba(0,0,0,0.3), 2px 2px 0px rgba(255,164,55,0.2)",
                letterSpacing: "0.02em",
              }}
            >
              {title}
            </h2>

            {/* Rough underline */}
            <div
              className="absolute -bottom-2 left-0 right-0 h-[3px] bg-[#ffa437] opacity-0 group-hover:opacity-60 transition-all duration-500"
              style={{
                clipPath: "polygon(0 0, 98% 30%, 100% 100%, 2% 70%)",
              }}
            />
          </div>

          {/* Hover description dengan vintage feel */}
          <div className="overflow-hidden max-h-0 group-hover:max-h-24 transition-all duration-700 ease-out">
            <p
              className="text-sm text-[#e0d5c7] leading-relaxed mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"
              style={{
                fontFamily: "'Merriweather', Georgia, serif",
                fontStyle: "italic",
              }}
            >
              Setiap jahitan menceritakan kisah. Setiap detail adalah pilihan
              sadar.
            </p>
          </div>
        </div>
      </div>

      {/* Stamp effect corner */}
      <div
        className="absolute bottom-4 right-4 w-20 h-20 border-[3px] border-[#ffa437]/30 rounded-full opacity-0 group-hover:opacity-60 transition-all duration-700 group-hover:rotate-12"
        style={{
          boxShadow: "inset 0 0 20px rgba(255,164,55,0.2)",
        }}
      />
    </div>
  );
};

const About = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

  return (
    <div className="bg-[#e8dcc8] text-[#1a1a1a] min-h-screen selection:bg-[#d4864a] selection:text-white overflow-x-hidden relative">
      {/* PREMIUM & UNIQUE FONTS */}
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

        /* Paper curl effect */
        @keyframes curl {
          0%, 100% { transform: translateX(0) rotateY(0deg) }
          50% { transform: translateX(2px) rotateY(1deg) }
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

        {/* Subtle stains */}
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-[#d4b896] rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-[#c9a571] rounded-full blur-[120px] opacity-15"></div>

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
      </div>

      {/* FLOATING INK BLOTS */}
      <div className="fixed inset-0 pointer-events-none z-1 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -80, 40, 0],
            rotate: [0, 45, -30, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] opacity-[0.04]"
          style={{
            background: `radial-gradient(circle, rgba(212,134,74,0.6) 0%, transparent 70%)`,
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* 1. INTRO SECTION - REDESIGNED */}
      <section className="relative min-h-[85vh] py-20 flex flex-col justify-center items-center overflow-hidden">
        {/* Large background text dengan vintage effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <h1
            className="text-[20vw] md:text-[25vw] font-black text-[#1a1a1a] whitespace-nowrap tracking-tighter"
            style={{
              fontFamily: "'Anton', 'Impact', sans-serif",
              textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            KHAS
          </h1>
        </motion.div>

        <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Rotating stamp badge */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -top-12 -right-4 md:-right-16 w-24 h-24 md:w-32 md:h-32 opacity-80"
            >
              <div className="relative w-full h-full">
                <div className="absolute inset-0 border-[3px] border-[#d4864a] rounded-full"></div>
                <div className="absolute inset-[6px] border-[2px] border-[#d4864a]/50 rounded-full"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="text-[10px] md:text-xs font-bold text-[#d4864a] rotate-[-15deg]"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    EST.
                    <br />
                    2024
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Top badge dengan retro style */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "backOut" }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-[#d4864a] border-[3px] border-[#1a1a1a] rounded-none mb-8 shadow-[4px_4px_0px_0px_rgba(26,26,26,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(26,26,26,0.4)] transition-all"
            >
              <Sparkles
                size={16}
                className="text-[#1a1a1a]"
                strokeWidth={2.5}
              />
              <p
                className="text-xs md:text-sm font-bold tracking-[0.25em] text-[#1a1a1a] uppercase"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                The Manifesto
              </p>
            </motion.div>

            {/* Main headline dengan bold typography */}
            <div className="space-y-6 mb-12">
              <motion.h1
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] text-[#1a1a1a] tracking-tight"
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: "0.03em",
                }}
              >
                BUKAN SEKADAR
              </motion.h1>

              <motion.div
                initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                animate={{ scale: 1, opacity: 1, rotate: -2 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="relative inline-block"
              >
                <span
                  className="relative text-5xl md:text-7xl lg:text-8xl font-black bg-[#2a2a2a] text-[#faf7f2] px-8 md:px-16 py-3 md:py-5 inline-block shadow-[8px_8px_0px_0px_rgba(212,134,74,0.5)] border-[4px] border-[#1a1a1a]"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    transform: "skewX(-3deg)",
                    letterSpacing: "0.05em",
                  }}
                >
                  SEPATU.
                </span>
                {/* Distressed corners */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#d4864a] opacity-70"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-[#d4864a] opacity-60"></div>
              </motion.div>
            </div>

            {/* Description dengan elegant typography */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="relative max-w-2xl mx-auto"
            >
              <div
                className="absolute -left-4 top-0 bottom-0 w-[3px] bg-[#d4864a]"
                style={{ clipPath: "polygon(0 0, 100% 2%, 100% 98%, 0 100%)" }}
              />
              <p
                className="text-lg md:text-xl lg:text-2xl text-[#3a3a3a] leading-relaxed font-normal pl-8"
                style={{ fontFamily: "'Merriweather', Georgia, serif" }}
              >
                Ini adalah perlawanan terhadap standar biasa. Khas Sneakers
                lahir dari jalanan Malang, ditempa oleh tangan ahli.
              </p>
            </motion.div>

            {/* Stats badges dengan vintage style */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="flex flex-wrap justify-center gap-8 md:gap-12 mt-16"
            >
              {[
                { icon: Zap, label: "Handcrafted", value: "100%" },
                { icon: Award, label: "Premium", value: "A+" },
                { icon: Star, label: "Rating", value: "5.0" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center gap-3 group"
                  whileHover={{ y: -5 }}
                >
                  <div className="p-4 bg-[#d4864a] border-[3px] border-[#1a1a1a] rounded-none shadow-[4px_4px_0px_0px_rgba(26,26,26,0.3)] group-hover:shadow-[6px_6px_0px_0px_rgba(26,26,26,0.4)] transition-all group-hover:rotate-3">
                    <stat.icon
                      size={24}
                      className="text-[#1a1a1a]"
                      strokeWidth={2.5}
                    />
                  </div>
                  <span
                    className="text-3xl font-black text-[#1a1a1a]"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-xs text-[#3a3a3a] uppercase tracking-widest"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

      </section>

      {/* 2. HORIZONTAL SCROLL SECTION */}
      <section
        ref={targetRef}
        className="relative h-[115vh] w-full bg-[#0a0a0a]"
      >
        {/* Vintage paper texture on dark */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' fill='white'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          {/* Large background text */}
          <div className="absolute top-8 md:top-16 left-8 md:left-16 z-0">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="text-[12vw] md:text-[10vw] font-black text-[#1a1a1a] leading-[0.85] tracking-tighter"
              style={{
                fontFamily: "'Anton', sans-serif",
                textShadow: "3px 3px 6px rgba(0,0,0,0.5)",
              }}
            >
              THE
              <br />
              PROCESS
            </motion.h2>
            {/* Rough accent line */}
            <div
              className="mt-6 h-[4px] w-32 bg-[#d4864a]"
              style={{ clipPath: "polygon(0 0, 97% 20%, 100% 100%, 3% 80%)" }}
            />
          </div>

          {/* Scrolling content */}
          <motion.div
            style={{ x }}
            className="flex gap-6 md:gap-16 pl-8 md:pl-28 pr-28 z-10"
          >
            {/* INTRO CARD */}
            <div className="w-[88vw] md:w-[32vw] flex-shrink-0 flex flex-col justify-center text-[#faf7f2] pr-8">
              <div className="space-y-8">
                {/* Stamp badge */}
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#d4864a] border-[3px] border-[#faf7f2] rounded-none w-fit shadow-[4px_4px_0px_0px_rgba(250,247,242,0.3)]">
                  <div className="w-2 h-2 bg-[#faf7f2] rounded-none"></div>
                  <span
                    className="text-xs font-bold uppercase tracking-widest text-[#0a0a0a]"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    Behind The Craft
                  </span>
                </div>

                {/* Heading */}
                <h3
                  className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    textShadow: "3px 3px 0px rgba(0,0,0,0.3)",
                  }}
                >
                  KENAPA <br />
                  <span className="text-[#d4864a]">KAMI?</span>
                </h3>

                {/* Description */}
                <div className="relative pl-6">
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#d4864a]"
                    style={{
                      clipPath: "polygon(0 0, 100% 3%, 100% 97%, 0 100%)",
                    }}
                  />
                  <p
                    className="text-lg md:text-xl text-[#e8dcc8] leading-relaxed"
                    style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                  >
                    Geser untuk melihat bagaimana kami mengubah bahan mentah
                    menjadi karya seni yang hidup di kaki Anda.
                  </p>
                </div>

                {/* CTA */}
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex items-center gap-3 px-4 py-2 bg-[#1a1a1a] border-2 border-[#d4864a] rounded-none shadow-[3px_3px_0px_0px_rgba(212,134,74,0.5)]">
                    <ArrowRight
                      size={20}
                      className="text-[#d4864a]"
                      strokeWidth={2.5}
                    />
                    <span
                      className="text-xs font-bold tracking-widest uppercase text-[#d4864a]"
                      style={{ fontFamily: "'Courier Prime', monospace" }}
                    >
                      Scroll
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARDS */}
            <HorizontalCard
              num="01"
              subtitle="The Origin"
              title="BORN IN MALANG"
              img="https://images.unsplash.com/photo-1596704170588-444453b3b3cb?q=80&w=1200"
            />

            <HorizontalCard
              num="02"
              subtitle="Craftsmanship"
              title="HANDS ON"
              img="https://images.unsplash.com/photo-1620286391484-98421c64dfc4?q=80&w=1200"
            />

            <HorizontalCard
              num="03"
              subtitle="Quality Control"
              title="ZERO DEFECT"
              img="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1200"
            />

            <HorizontalCard
              num="04"
              subtitle="Final Touch"
              title="PERFECTION"
              img="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200"
            />

            {/* OUTRO CARD */}
            <div className="w-[88vw] md:w-[42vw] flex-shrink-0 flex flex-col justify-center items-center bg-[#e8dcc8] text-[#1a1a1a] rounded-[2.5rem] p-12 md:p-16 border-[4px] border-[#1a1a1a] shadow-[12px_12px_0px_0px_rgba(26,26,26,0.4)] relative overflow-hidden">
              {/* Paper texture */}
              <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Ink stains */}
              <div className="absolute top-10 right-10 w-32 h-32 bg-[#d4864a] rounded-full blur-[60px] opacity-20"></div>
              <div className="absolute bottom-10 left-10 w-40 h-40 bg-[#c9a571] rounded-full blur-[80px] opacity-15"></div>

              <div className="relative z-10 text-center space-y-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex p-6 bg-[#d4864a] border-[4px] border-[#1a1a1a] rounded-none shadow-[6px_6px_0px_0px_rgba(26,26,26,0.4)]"
                >
                  <MapPin
                    size={48}
                    className="text-[#1a1a1a]"
                    strokeWidth={2.5}
                  />
                </motion.div>

                {/* Heading */}
                <h3
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-center leading-tight"
                  style={{ fontFamily: "'Anton', sans-serif" }}
                >
                  SIAP MENJADI <br />
                  <span className="text-[#d4864a]">BAGIAN DARI KAMI?</span>
                </h3>

                {/* Description */}
                <p
                  className="text-lg text-[#3a3a3a] max-w-md mx-auto leading-relaxed"
                  style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                >
                  Temukan koleksi eksklusif yang telah menunggu langkah Anda
                </p>

                {/* CTA Button */}
                <a
                  href="/product"
                  className="group inline-flex items-center gap-4 px-12 py-6 bg-[#1a1a1a] text-white font-bold rounded-none hover:bg-[#d4864a] hover:text-[#1a1a1a] transition-all duration-500 shadow-[8px_8px_0px_0px_rgba(212,134,74,0.5)] hover:shadow-[10px_10px_0px_0px_rgba(26,26,26,0.4)] border-[3px] border-[#1a1a1a] text-lg uppercase tracking-wider"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  Lihat Koleksi
                  <ArrowRight
                    size={24}
                    strokeWidth={2.5}
                    className="group-hover:translate-x-2 transition-transform"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
