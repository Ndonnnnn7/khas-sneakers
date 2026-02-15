import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles, Eye, Star, Zap } from "lucide-react";

export const productsData = [
  {
    id: 1,
    name: "KOBE 4",
    year: "2008",
    slug: "kobe-4",
    color: "#552583",
    accent: "#FDB927",
    tagline: "The Precision Era",
    image: "public/img/kobe-4.svg",
  },
  {
    id: 2,
    name: "KOBE 5",
    year: "2009",
    slug: "kobe-5",
    color: "#FDB927",
    accent: "#552583",
    tagline: "Ring Season",
    image: "public/img/kobe-5.svg",
  },
  {
    id: 3,
    name: "KOBE 6",
    year: "2010",
    slug: "kobe-6",
    color: "#8dc63f",
    accent: "#000000",
    tagline: "The Grinch Legacy",
    image: "public/img/kobe-6.svg",
  },
  {
    id: 4,
    name: "KOBE 8",
    year: "2012",
    slug: "kobe-8",
    color: "#ff4500",
    accent: "#1e1e1e",
    tagline: "System Supreme",
    image: "public/img/kobe-8.svg",
  },
  {
    id: 5,
    name: "KOBE 9",
    year: "2014",
    slug: "kobe-9",
    color: "#1e1e1e",
    accent: "#ffa437",
    tagline: "Elite Innovation",
    image: "public/img/kobe-9.svg",
  },
];

const Product = () => {
  const [hoveredShoe, setHoveredShoe] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative bg-[#e8dcc8] text-[#1a1a1a] min-h-screen selection:bg-[#d4864a] selection:text-white overflow-hidden">
      {/* MATCHING FONTS */}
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

        /* Vintage flicker */
        @keyframes flicker {
          0%, 100% { opacity: 1 }
          50% { opacity: 0.98 }
        }
      `}</style>

      {/* LAYERED PAPER TEXTURE BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Base paper */}
        <div className="absolute inset-0 bg-[#e8dcc8]"></div>
        
        {/* Old paper texture */}
        <div 
          className="absolute inset-0 opacity-[0.15] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' seed='2' /%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px'
          }}
        />
        
        {/* Coffee stains */}
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-[#d4b896] rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-[#c9a571] rounded-full blur-[120px] opacity-15"></div>
        <div className="absolute top-2/3 right-1/5 w-48 h-48 bg-[#d4864a] rounded-full blur-[80px] opacity-10"></div>
        
        {/* Fine grain */}
        <div 
          className="absolute inset-0 opacity-[0.08] noise-texture"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='3.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: '120px 120px',
          }}
        />
        
        {/* Vintage edge darkening */}
        <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]"></div>
        
        {/* Scratches */}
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
            )`
          }}
        />
      </div>

      {/* FLOATING INK BLOTS */}
      <div className="fixed inset-0 pointer-events-none z-1 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 150, -100, 0],
            y: [0, -120, 70, 0],
            rotate: [0, 60, -40, 0],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] opacity-[0.04]"
          style={{
            background: `radial-gradient(circle, rgba(212,134,74,0.6) 0%, transparent 70%)`,
            filter: 'blur(60px)'
          }}
        />
      </div>

      {/* DECORATIVE VINTAGE ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-64 h-64 border-[3px] border-[#1a1a1a] rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-40 left-40 w-96 h-96 border-[3px] border-[#d4864a]"
        />
      </div>

      {/* PREMIUM HEADER - Vintage Magazine Style */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-24 md:top-8 left-6 md:left-16 z-20"
      >
        {/* Stamp Badge */}
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#d4864a] border-[3px] border-[#1a1a1a] rounded-none mb-5 shadow-[4px_4px_0px_0px_rgba(26,26,26,0.3)]">
          <div className="relative w-6 h-6">
            <div className="absolute inset-0 border-[2px] border-[#1a1a1a] rounded-full"></div>
            <Star size={12} fill="#1a1a1a" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#1a1a1a]" />
          </div>
          <h2 
            className="text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-[#1a1a1a]"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            The Mamba Archive
          </h2>
        </div>

        {/* Description with rough accent */}
        <div className="flex items-start gap-4">
          <div className="h-16 w-[4px] bg-[#d4864a] rounded-none"
               style={{ clipPath: 'polygon(0 0, 100% 3%, 100% 97%, 0 100%)' }}
          />
          <div>
            <p 
              className="text-[#3a3a3a] text-xs uppercase tracking-widest mb-2 font-bold"
              style={{ fontFamily: "'Courier Prime', monospace" }}
            >
              Interactive Catalog
            </p>
            <p 
              className="text-sm text-[#1a1a1a] font-normal max-w-xs leading-relaxed"
              style={{ fontFamily: "'Merriweather', Georgia, serif" }}
            >
              Hover to reveal • Click to explore colorways
            </p>
          </div>
        </div>
      </motion.div>

      {/* FLOATING STATS CARD - Vintage Postcard */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="hidden lg:block absolute top-32 right-16 z-20"
      >
        <div className="bg-[#f5eee0] border-[4px] border-[#1a1a1a] rounded-none p-6 shadow-[6px_6px_0px_0px_rgba(26,26,26,0.3)] relative overflow-hidden">
          {/* Paper texture */}
          <div 
            className="absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`
            }}
          />
          
          {/* Stamp in corner */}
          <div className="absolute top-3 right-3 w-12 h-12 border-[2px] border-[#d4864a]/40 transform rotate-12 flex items-center justify-center">
            <Zap size={16} className="text-[#d4864a]/50" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 bg-[#d4864a]"></div>
              <span 
                className="text-xs uppercase tracking-widest text-[#3a3a3a] font-bold"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Collection Stats
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span 
                  className="text-4xl font-black text-[#1a1a1a]"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {productsData.length}
                </span>
                <span 
                  className="text-xs text-[#3a3a3a] font-bold uppercase tracking-wider"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  Models
                </span>
              </div>
              <div className="h-[4px] w-full bg-[#1a1a1a]/15 rounded-none overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 1.5 }}
                  className="h-full bg-[#d4864a] rounded-none"
                />
              </div>
            </div>
          </div>

          {/* Distressed corner */}
          <div className="absolute bottom-2 left-2 w-4 h-4 bg-[#d4864a] opacity-30"></div>
        </div>
      </motion.div>

      {/* MAIN LIST - Vintage Catalog Style */}
      <div
        className="relative z-10 w-full min-h-screen flex flex-col justify-center pt-48 md:pt-56 pb-20"
        id="collection"
        onMouseLeave={() => setHoveredShoe(null)}
      >
        {productsData.map((item, index) => {
          const isHovered = hoveredShoe?.id === item.id;
          const isFaded = hoveredShoe !== null && !isHovered;

          return (
            <Link
              key={item.id}
              to={`/product/${item.slug}`}
              className="block relative w-full border-b-[3px] border-[#1a1a1a]/20 group overflow-hidden"
              style={{ 
                borderImage: 'repeating-linear-gradient(90deg, #1a1a1a 0px, #1a1a1a 10px, transparent 10px, transparent 20px) 3'
              }}
              onMouseEnter={() => {
                setHoveredShoe(item);
                setCursorVariant("hover");
              }}
              onMouseLeave={() => setCursorVariant("default")}
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="container mx-auto px-6 md:px-16 py-8 md:py-12 flex justify-between items-center transition-opacity duration-500"
                style={{ opacity: isFaded ? 0.15 : 1 }}
              >
                {/* LEFT SECTION */}
                <div className="flex items-center gap-6 md:gap-12 flex-1">
                  {/* Index Number with stamp effect */}
                  <div className="relative">
                    <span 
                      className="absolute text-5xl md:text-7xl font-black text-[#d4864a] opacity-[0.08] -translate-x-2 -translate-y-2 pointer-events-none"
                      style={{ 
                        fontFamily: "'Bebas Neue', sans-serif",
                        transform: 'rotate(-8deg)'
                      }}
                    >
                      {String(item.id).padStart(2, "0")}
                    </span>
                    <span 
                      className="relative text-5xl md:text-7xl font-black text-[#1a1a1a]/25 group-hover:text-[#d4864a] transition-all duration-500 group-hover:scale-110 inline-block"
                      style={{ 
                        fontFamily: "'Bebas Neue', sans-serif",
                        textShadow: isHovered ? '3px 3px 0px rgba(0,0,0,0.2)' : 'none'
                      }}
                    >
                      {String(item.id).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Main Title with vintage effects */}
                  <div className="flex-1">
                    <h1
                      className="text-5xl md:text-[8vw] lg:text-[10vw] font-black leading-none tracking-tighter transition-all duration-700 relative"
                      style={{
                        fontFamily: "'Anton', sans-serif",
                        WebkitTextStroke: isHovered ? "0px" : "2px #1a1a1a",
                        color: isHovered ? item.color : "transparent",
                        transform: isHovered
                          ? "translateX(30px) skewX(-2deg)"
                          : "translateX(0px)",
                        textShadow: isHovered
                          ? `5px 5px 0px ${item.accent}30, 3px 3px 0px rgba(0,0,0,0.2)`
                          : "none",
                      }}
                    >
                      {item.name}
                    </h1>

                    {/* Tagline with italic serif */}
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        x: isHovered ? 30 : -20,
                      }}
                      transition={{ duration: 0.5 }}
                      className="text-lg md:text-2xl font-bold italic text-[#1a1a1a]/70 mt-3 ml-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {item.tagline}
                    </motion.p>

                    {/* Rough underline on hover */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                      className="h-[3px] bg-[#d4864a] mt-2 ml-8 origin-left"
                      style={{ 
                        width: '200px',
                        clipPath: 'polygon(0 50%, 5% 20%, 10% 70%, 20% 40%, 30% 60%, 40% 30%, 50% 70%, 60% 40%, 70% 60%, 80% 30%, 90% 60%, 95% 40%, 100% 50%)'
                      }}
                    />
                  </div>
                </div>

                {/* RIGHT SECTION - Vintage badges */}
                <div className="flex flex-col items-end gap-4">
                  {/* Year Stamp Badge */}
                  <motion.div
                    initial={{ scale: 1, rotate: 0 }}
                    whileHover={{ scale: 1.05, rotate: -5 }}
                    className="px-6 py-3 bg-[#d4864a] border-[3px] border-[#1a1a1a] rounded-none opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-10 group-hover:translate-x-0 shadow-[4px_4px_0px_0px_rgba(26,26,26,0.3)]"
                  >
                    <span 
                      className="text-2xl md:text-3xl font-black text-[#1a1a1a]"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {item.year}
                    </span>
                  </motion.div>

                  {/* CTA Button - Brutalist */}
                  <motion.div
                    initial={{ x: 40, opacity: 0 }}
                    animate={{
                      x: isHovered ? 0 : 40,
                      opacity: isHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="flex items-center gap-3 px-6 py-3 bg-[#1a1a1a] text-[#e8dcc8] rounded-none shadow-[5px_5px_0px_0px_rgba(212,134,74,0.5)] hover:shadow-[7px_7px_0px_0px_rgba(212,134,74,0.7)] hover:-translate-y-1 transition-all duration-300 border-[3px] border-[#1a1a1a]"
                  >
                    <Eye size={18} strokeWidth={2.5} />
                    <span 
                      className="text-sm font-bold uppercase tracking-wider"
                      style={{ fontFamily: "'Courier Prime', monospace" }}
                    >
                      Explore
                    </span>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={2.5}
                      className="group-hover:rotate-45 transition-transform duration-300"
                    />
                  </motion.div>
                </div>
              </motion.div>

              {/* Animated background reveal */}
              <div className="absolute inset-0 -z-10 overflow-hidden">
                {/* Color sweep */}
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: isHovered ? "0%" : "-100%" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 opacity-[0.12]"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${item.color} 50%, transparent 100%)`,
                  }}
                />

                {/* Vintage pattern */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-[0.04] transition-opacity duration-700"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23000000'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />
              </div>

              {/* Top edge accent */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovered ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="absolute top-0 left-0 right-0 h-[4px] origin-left"
                style={{
                  background: item.accent,
                  clipPath: 'polygon(0 50%, 3% 20%, 7% 70%, 12% 40%, 17% 60%, 23% 30%, 28% 70%, 35% 40%, 42% 60%, 48% 30%, 55% 60%, 62% 40%, 68% 60%, 75% 30%, 82% 60%, 88% 40%, 93% 70%, 97% 40%, 100% 50%)'
                }}
              />
            </Link>
          );
        })}
      </div>

      {/* FLOATING IMAGE REVEAL - Vintage Poster Style */}
      <AnimatePresence>
        {hoveredShoe && (
          <motion.div
            key={hoveredShoe.id}
            initial={{ opacity: 0, scale: 0.4, rotate: -25 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: -12,
              x: mousePosition.x - 350,
              y: mousePosition.y - 350,
            }}
            exit={{ opacity: 0, scale: 0.6, rotate: 15 }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 25,
              mass: 0.8,
            }}
            className="fixed top-0 left-0 w-[700px] h-[700px] pointer-events-none z-50 hidden md:flex items-center justify-center"
          >
            {/* Layered vintage poster effect */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Outer glow - rough edges */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-[500px] h-[500px] blur-[120px]"
                style={{ 
                  backgroundColor: hoveredShoe.color,
                  clipPath: 'polygon(10% 0%, 90% 5%, 95% 90%, 5% 95%)'
                }}
              />

              {/* Middle glow */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.4, 0.6, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute w-[350px] h-[350px] blur-[80px]"
                style={{ backgroundColor: hoveredShoe.accent }}
              />
            </div>

            {/* Decorative vintage frame */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute w-[450px] h-[450px] border-[3px] border-dashed opacity-20"
              style={{ 
                borderColor: hoveredShoe.color,
                borderRadius: '40% 60% 50% 50% / 60% 40% 60% 40%'
              }}
            />

            {/* Paper texture overlay on floating card */}
            <div 
              className="absolute inset-[100px] opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`
              }}
            />

            {/* Shoe Image with vintage effects */}
            <motion.div
              animate={{
                rotate: [-12, -9, -12],
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              <img
                src={hoveredShoe.image}
                alt={hoveredShoe.name}
                className="w-full h-auto object-contain -rotate-12"
                style={{
                  filter: `drop-shadow(0 0 40px ${hoveredShoe.color}50) drop-shadow(0 25px 50px rgba(0,0,0,0.4)) sepia(0.1)`,
                }}
              />
            </motion.div>

            {/* Info card - Vintage label style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-20 left-1/2 -translate-x-1/2 px-8 py-4 bg-[#f5eee0] border-[3px] border-[#1a1a1a] rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,0.3)]"
            >
              {/* Paper texture */}
              <div 
                className="absolute inset-0 opacity-[0.1]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' /%3E%3C/filter%3E%3Crect width='50' height='50' filter='url(%23paper)'/%3E%3C/svg%3E")`
                }}
              />
              
              <div className="flex items-center gap-4 relative z-10">
                <div
                  className="w-3 h-3"
                  style={{ backgroundColor: hoveredShoe.color }}
                ></div>
                <span
                  className="text-sm font-black uppercase tracking-wider"
                  style={{ 
                    fontFamily: "'Bebas Neue', sans-serif",
                    color: hoveredShoe.color 
                  }}
                >
                  {hoveredShoe.name}
                </span>
                <span 
                  className="text-sm font-bold text-[#3a3a3a]"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  — {hoveredShoe.year}
                </span>
              </div>

              {/* Corner accent */}
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#d4864a] opacity-50"></div>
            </motion.div>

            {/* Sparkle particles - vintage stars */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: [0, (i % 2 ? 100 : -100) * Math.cos(i)],
                  y: [0, (i % 2 ? 100 : -100) * Math.sin(i)],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeOut",
                }}
                className="absolute w-2 h-2"
                style={{ backgroundColor: hoveredShoe.accent }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* CUSTOM CURSOR - Vintage crosshair */}
      <motion.div
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
          scale: cursorVariant === "hover" ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className="hidden md:block fixed top-0 left-0 w-6 h-6 pointer-events-none z-[100]"
      >
        {/* Crosshair design */}
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-[#d4864a] -translate-y-1/2"></div>
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-[#d4864a] -translate-x-1/2"></div>
        <div className="absolute inset-[6px] border-[2px] border-[#d4864a]"></div>
      </motion.div>
    </div>
  );
};

export default Product;