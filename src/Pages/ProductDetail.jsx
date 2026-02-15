import { useParams, Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowLeft,
  Disc,
  Shield,
  Ruler,
  Truck,
  Zap,
  ArrowUpRight,
  Star,
} from "lucide-react";
import { useState, useRef } from "react";

// --- MATCHING FONTS ---
const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Courier+Prime:wght@400;700&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Oswald:wght@400;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');

  /* Animated noise */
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

  /* Hidescrollbar */
  .hide-scroll::-webkit-scrollbar { display: none; }
  .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
`;

// --- DATABASE ---
const mambaVault = {
  "kobe-4": {
    name: "KOBE IV",
    year: "2008",
    tagline: "THE LOW-TOP REVOLUTION",
    story:
      "Kobe memaksa Nike membuat yang mustahil: sepatu basket low-top untuk performa elite. Hasilnya? Sebuah manifesto melawan tradisi.",
    desc: "Sepatu low-top pertama yang merevolusi basket. Terinspirasi dari dinamika pergerakan sepak bola.",
    tech: ["Flywire", "Lunar Foam", "Low-cut Ankle"],
    colorways: [
      {
        name: "Draft Day",
        story:
          "Mengenang malam dimana Lakers menukar Vlade Divac dengan hak draft #13 untuk mendapatkan remaja 17 tahun bernama Kobe Bean Bryant.",
        price: "IDR 4.500.000",
        color: "#007A33",
        accent: "#FFD700",
        image: "https://pngimg.com/d/sneakers_PNG98662.png",
        rarity: "Limited",
        stock: 12,
      },
      {
        name: "Gold Medal",
        story:
          "Beijing 2008. Team USA merebut kembali emas Olimpiade. Kobe memimpin 'Redeem Team' dengan obsesi yang sama seperti sepatunya.",
        price: "IDR 5.200.000",
        color: "#CFB53B",
        accent: "#C41E3A",
        image: "https://pngimg.com/d/sneakers_PNG98661.png",
        rarity: "Legendary",
        stock: 5,
      },
    ],
  },
  "kobe-5": {
    name: "KOBE V",
    year: "2009",
    tagline: "SECOND SKIN THEORY",
    story:
      "Evolusi radikal. Bukan lagi sepatu - ini adalah ekstensi dari tubuh Kobe. Lebih ringan. Lebih tajam. Lebih mematikan.",
    desc: "Lebih ringan, lebih rendah. Didesain layaknya kulit kedua dengan teknologi mutakhir Flywire.",
    tech: ["Flywire 2.0", "Zoom Air", "Snake Scales"],
    colorways: [
      {
        name: "Bruce Lee",
        story:
          "Tribute kepada idola Kobe. 'Be Water, My Friend' - filosofi yang diterjemahkan ke dalam setiap gerakan di lapangan.",
        price: "IDR 6.800.000",
        color: "#FDB927",
        accent: "#000000",
        image: "https://pngimg.com/d/sneakers_PNG98661.png",
        rarity: "Holy Grail",
        stock: 3,
      },
      {
        name: "Chaos",
        story:
          "Warna Lakers iconic. Ungu dan emas. Chaos adalah seni - menciptakan kekacauan di defense lawan dengan footwork yang tak terprediksi.",
        price: "IDR 5.500.000",
        color: "#552583",
        accent: "#FDB927",
        image: "https://pngimg.com/d/sneakers_PNG98662.png",
        rarity: "Limited",
        stock: 8,
      },
    ],
  },
  "kobe-6": {
    name: "KOBE VI",
    year: "2010",
    tagline: "THE SNAKE AWAKENS",
    story:
      "Sisik ular. Simbol alter-ego. Black Mamba isn't just a nickname - it's a declaration of intent. Strike fast. Strike deadly.",
    desc: "Menampilkan sisik polyurethane ikonik yang merepresentasikan alter-ego mematikan The Black Mamba.",
    tech: ["Snake Scales", "Zoom Air", "Island Traction"],
    colorways: [
      {
        name: "Grinch",
        story:
          "Christmas Day 2010. Kobe mencuri natal dari Miami Heat dengan 42 points. Sepatu hijau toxic ini menjadi legenda instan.",
        price: "IDR 7.500.000",
        color: "#8dc63f",
        accent: "#FF0000",
        image: "https://pngimg.com/d/sneakers_PNG98662.png",
        rarity: "Holy Grail",
        stock: 2,
      },
      {
        name: "Reverse",
        story:
          "Pembalikan yang sama deadly-nya. Merah darah dengan accent hijau racun. Untuk mereka yang ingin membuat statement berbeda.",
        price: "IDR 6.500.000",
        color: "#e32228",
        accent: "#8dc63f",
        image: "https://pngimg.com/d/sneakers_PNG98661.png",
        rarity: "Legendary",
        stock: 15,
      },
      {
        name: "Mambacurial",
        story:
          "Fusion sempurna: sepatu basket Kobe dengan DNA sepatu sepak bola Nike Mercurial.",
        price: "IDR 8.000.000",
        color: "#d6226f",
        accent: "#000000",
        image: "https://pngimg.com/d/sneakers_PNG98662.png",
        rarity: "Holy Grail",
        stock: 1,
      },
    ],
  },
};

const ProductDetail = () => {
  const { id } = useParams();
  const model = mambaVault[id] || mambaVault["kobe-6"];
  const containerRef = useRef(null);

  const [selectedColorway, setSelectedColorway] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, 150]);

  if (selectedColorway === null && selectedSize !== null) {
    setSelectedSize(null);
  }

  if (!model) return null;

  return (
    <div
      ref={containerRef}
      className="relative bg-[#e8dcc8] text-[#1a1a1a] selection:bg-[#d4864a] selection:text-white min-h-screen overflow-hidden"
    >
      <style>{fontStyles}</style>

      {/* LAYERED PAPER TEXTURE */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' seed='2' /%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-[#d4b896] rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-[#c9a571] rounded-full blur-[120px] opacity-15"></div>

        <div
          className="absolute inset-0 opacity-[0.08] noise-texture"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: "120px 120px",
          }}
        />

        <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]"></div>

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

      {/* FIXED NAVIGATION - Vintage Ticket */}
      <motion.div
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        className="fixed top-8 left-8 z-50"
      >
        <Link
          to="/#collection"
          className="group flex items-center bg-[#f5eee0] border-[3px] border-[#1a1a1a] shadow-[4px_4px_0px_0px_rgba(26,26,26,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(212,134,74,0.5)] hover:-translate-y-1 transition-all duration-300 px-6 py-3 cursor-pointer rounded-none"
        >
          {/* Paper texture */}
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' /%3E%3C/filter%3E%3Crect width='50' height='50' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            }}
          />
          <ArrowLeft
            size={16}
            strokeWidth={3}
            className="mr-2 group-hover:-translate-x-1 transition-transform text-[#1a1a1a] relative z-10"
          />
          <span
            className="text-xs font-bold tracking-[0.2em] uppercase text-[#1a1a1a] relative z-10"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Return
          </span>
        </Link>
      </motion.div>

      {/* HERO SECTION */}
      <motion.section
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-32 pb-20"
      >
        {/* Background Giant Number */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.04] z-0">
          <span
            className="text-[50vw] leading-none text-[#1a1a1a]"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {model.year.slice(-2)}
          </span>
        </div>

        <div className="grid md:grid-cols-12 gap-8 relative z-10 max-w-7xl mx-auto w-full items-end">
          {/* Left Title Area */}
          <div className="md:col-span-8">
            <div className="flex items-center gap-4 mb-6 pb-4 inline-flex">
              <div className="w-12 h-12 border-[2px] border-[#1a1a1a] flex items-center justify-center bg-[#d4864a] rounded-full relative">
                <div className="absolute inset-[3px] border border-[#1a1a1a]/20 rounded-full"></div>
                <Disc
                  className="text-[#1a1a1a] relative z-10"
                  size={16}
                  strokeWidth={3}
                />
              </div>
              <div>
                <span
                  className="text-xs font-bold tracking-[0.25em] uppercase text-[#3a3a3a] block"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  Classified Archive
                </span>
                <span
                  className="text-xs font-bold tracking-widest uppercase text-[#d4864a]"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  {model.year}
                </span>
              </div>
            </div>

            <h1 className="text-7xl md:text-[10vw] leading-[0.85] tracking-tighter mb-6 text-[#1a1a1a]">
              <span style={{ fontFamily: "'Anton', sans-serif" }}>
                {model.name.split(" ")[0]}
              </span>
              <span
                className="italic text-[#d4864a] ml-4 font-bold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {model.name.split(" ")[1]}
              </span>
            </h1>
          </div>

          {/* Right Info Box - Vintage Postcard */}
          <div className="md:col-span-4 border-[4px] border-[#1a1a1a] bg-[#f5eee0] p-8 shadow-[8px_8px_0px_0px_rgba(26,26,26,0.4)] transform md:rotate-2 hover:rotate-0 transition-transform duration-500 rounded-none relative overflow-hidden">
            {/* Paper texture */}
            <div
              className="absolute inset-0 opacity-[0.1]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Stamp corner */}
            <div className="absolute top-3 right-3 w-12 h-12 border-[2px] border-[#d4864a]/40 rounded-full transform rotate-12 flex items-center justify-center">
              <Star
                size={16}
                fill="#d4864a"
                className="text-[#d4864a] opacity-50"
              />
            </div>

            <div className="relative z-10">
              <p
                className="text-xs text-[#3a3a3a] mb-3 font-bold uppercase tracking-wider"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Doc Ref: {id.toUpperCase()}-00
              </p>
              <h3
                className="text-3xl mb-4 text-[#d4864a] leading-tight font-black"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {model.tagline}
              </h3>
              <p
                className="text-sm leading-relaxed pl-4 text-[#1a1a1a] italic relative"
                style={{ fontFamily: "'Merriweather', Georgia, serif" }}
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#d4864a]"
                  style={{
                    clipPath: "polygon(0 0, 100% 3%, 100% 97%, 0 100%)",
                  }}
                ></div>
                {model.story}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {model.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-[#1a1a1a] text-[#d4864a] text-[10px] uppercase tracking-widest font-bold hover:bg-[#d4864a] hover:text-[#1a1a1a] transition-colors cursor-default rounded-none border-[2px] border-[#1a1a1a]"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Distressed corner */}
            <div className="absolute bottom-2 left-2 w-4 h-4 bg-[#d4864a] opacity-30"></div>
          </div>
        </div>
      </motion.section>

      {/* COLORWAYS GALLERY SECTION */}
      <section className="relative z-20 py-32 px-6 md:px-12 bg-[#0a0a0a] text-[#e8dcc8] border-t-[4px] border-[#d4864a]">
        {/* Texture overlays */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 pb-8 gap-4 relative">
            {/* Rough divider line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#d4864a]/20"
              style={{
                clipPath:
                  "polygon(0 50%, 5% 20%, 10% 70%, 20% 40%, 30% 60%, 40% 30%, 50% 70%, 60% 40%, 70% 60%, 80% 30%, 90% 60%, 95% 40%, 100% 50%)",
              }}
            />

            <h2
              className="text-5xl md:text-7xl text-[#e8dcc8] font-black"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              AVAILABLE <span className="text-[#d4864a]">COLORWAYS</span>
            </h2>
            <div
              className="px-4 py-2 bg-[#d4864a] border-[3px] border-[#1a1a1a] rounded-none font-bold tracking-widest text-sm"
              style={{ fontFamily: "'Courier Prime', monospace" }}
            >
              <span className="text-[#1a1a1a]">
                [{model.colorways.length} EDITIONS]
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {model.colorways.map((cw, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedColorway(cw)}
              >
                {/* VINTAGE CATALOG CARD */}
                <div className="group relative bg-[#f5eee0] text-[#1a1a1a] border-[4px] border-[#1a1a1a] p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(212,134,74,0.6)] flex flex-col h-full rounded-none overflow-hidden">
                  {/* Paper texture */}
                  <div
                    className="absolute inset-0 opacity-[0.08]"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`,
                    }}
                  />

                  {/* Card Header */}
                  <div className="flex justify-between items-center pb-4 mb-6 relative z-10 border-b-[3px] border-[#1a1a1a]/20">
                    <span
                      className="px-3 py-1 bg-[#1a1a1a] text-[#d4864a] font-bold text-xs uppercase tracking-wider rounded-none border-[2px] border-[#1a1a1a]"
                      style={{ fontFamily: "'Courier Prime', monospace" }}
                    >
                      {cw.rarity}
                    </span>
                    <span
                      className="text-xs font-bold text-[#3a3a3a] tracking-wider"
                      style={{ fontFamily: "'Courier Prime', monospace" }}
                    >
                      S/N: {index + 1}00{id.split("-")[1]}
                    </span>
                  </div>

                  {/* Image Container */}
                  <div className="relative h-64 w-full flex items-center justify-center mb-6 flex-grow">
                    {/* Glow effect */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-0 blur-2xl"
                      style={{ backgroundColor: cw.color }}
                    ></div>

                    {/* The Shoe */}
                    <motion.img
                      src={cw.image}
                      alt={cw.name}
                      className="w-[115%] h-auto max-h-[120%] object-contain mix-blend-multiply drop-shadow-[0_15px_15px_rgba(0,0,0,0.2)] z-10 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-6 group-hover:-translate-y-6"
                      style={{
                        filter: "sepia(0.1)",
                      }}
                    />
                  </div>

                  {/* Card Footer */}
                  <div className="border-t-[3px] border-[#1a1a1a] pt-4 flex justify-between items-end mt-auto relative z-10">
                    <div>
                      <h4
                        className="text-4xl mb-1 text-[#1a1a1a] group-hover:text-[#d4864a] transition-colors font-black"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {cw.name}
                      </h4>
                      <p
                        className="text-sm font-bold text-[#3a3a3a]"
                        style={{ fontFamily: "'Courier Prime', monospace" }}
                      >
                        {cw.price}
                      </p>
                    </div>
                    <div className="w-12 h-12 border-[3px] border-[#1a1a1a] flex items-center justify-center bg-[#1a1a1a] text-[#d4864a] group-hover:bg-[#d4864a] group-hover:text-[#1a1a1a] transition-colors rounded-none shadow-[3px_3px_0px_0px_rgba(26,26,26,0.3)]">
                      <ArrowUpRight size={24} strokeWidth={3} />
                    </div>
                  </div>

                  {/* Distressed corner */}
                  <div className="absolute bottom-2 right-2 w-4 h-4 bg-[#d4864a] opacity-20"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {selectedColorway && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a0a0a]/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-8"
          >
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setSelectedColorway(null)}
            ></div>

            <motion.div
              initial={{ y: 100, rotateX: 20, opacity: 0 }}
              animate={{ y: 0, rotateX: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-6xl w-full max-h-[90vh] bg-[#e8dcc8] border-[4px] border-[#d4864a] shadow-[16px_16px_0px_0px_rgba(26,26,26,0.6)] flex flex-col md:flex-row overflow-hidden z-10 rounded-none"
            >
              {/* Paper texture */}
              <div
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Close Button */}
              <button
                onClick={() => setSelectedColorway(null)}
                className="absolute top-4 right-4 z-50 w-12 h-12 border-[3px] border-[#1a1a1a] bg-[#d4864a] hover:bg-[#1a1a1a] hover:text-[#d4864a] text-[#1a1a1a] flex items-center justify-center transition-colors shadow-[4px_4px_0px_0px_rgba(26,26,26,0.4)] rounded-none font-black text-2xl"
                style={{ fontFamily: "'Anton', sans-serif" }}
              >
                X
              </button>

              {/* LEFT: Visual */}
              <div className="md:w-1/2 relative bg-[#f5eee0] flex items-center justify-center p-8 md:p-16 border-b-[4px] md:border-b-0 md:border-r-[4px] border-[#1a1a1a] overflow-hidden">
                {/* BG Typography */}
                <h2
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] md:text-[12vw] text-[#1a1a1a]/5 whitespace-nowrap rotate-90 md:rotate-0 select-none pointer-events-none font-black"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {selectedColorway.name}
                </h2>

                {/* Floating Shoe */}
                <motion.img
                  src={selectedColorway.image}
                  alt={selectedColorway.name}
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)] z-10"
                  animate={{ y: [-10, 10, -10], rotate: [-1, 1, -1] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ filter: "sepia(0.1)" }}
                />

                {/* Stock Badge */}
                <div
                  className="absolute bottom-6 left-6 border-[3px] border-[#1a1a1a] px-4 py-2 bg-[#1a1a1a] text-[#e8dcc8] rounded-none font-bold text-xs uppercase tracking-wider"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  Stock:{" "}
                  <span className="text-[#d4864a]">
                    {selectedColorway.stock} Pairs
                  </span>
                </div>
              </div>

              {/* RIGHT: Checkout */}
              <div className="md:w-1/2 flex flex-col bg-[#f5eee0] overflow-y-auto hide-scroll">
                <div className="p-8 md:p-12 flex-grow flex flex-col">
                  {/* Header */}
                  <div className="mb-8">
                    <div className="flex gap-2 mb-4">
                      <span
                        className="text-xs bg-[#1a1a1a] text-[#d4864a] px-3 py-1 font-bold border-[2px] border-[#1a1a1a] uppercase tracking-wider rounded-none"
                        style={{ fontFamily: "'Courier Prime', monospace" }}
                      >
                        {selectedColorway.rarity}
                      </span>
                      <span
                        className="text-xs border-[2px] border-[#1a1a1a] px-3 py-1 bg-[#e8dcc8] text-[#1a1a1a] font-bold uppercase tracking-wider rounded-none"
                        style={{ fontFamily: "'Courier Prime', monospace" }}
                      >
                        {selectedColorway.color}
                      </span>
                    </div>
                    <h3
                      className="text-5xl md:text-6xl text-[#1a1a1a] leading-[0.9] mb-2 font-black"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {selectedColorway.name}
                    </h3>
                    <p
                      className="text-3xl font-black text-[#d4864a]"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {selectedColorway.price}
                    </p>
                  </div>

                  {/* Lore */}
                  <div className="border-t-[3px] border-b-[3px] border-[#1a1a1a] py-6 mb-8 bg-[#1a1a1a]/5 px-4 border-dashed">
                    <h4
                      className="text-lg mb-2 text-[#1a1a1a] font-black uppercase tracking-wider"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      Archive Lore
                    </h4>
                    <p
                      className="text-sm leading-relaxed text-[#1a1a1a] italic"
                      style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                    >
                      "{selectedColorway.story}"
                    </p>
                  </div>

                  {/* Size Selector */}
                  <div className="mb-10">
                    <div className="flex justify-between items-center mb-4">
                      <h4
                        className="text-xl tracking-wide text-[#1a1a1a] font-black uppercase"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        Select Size (EU)
                      </h4>
                      <button
                        className="flex items-center gap-1 text-xs text-[#3a3a3a] font-bold hover:text-[#d4864a] transition-colors uppercase tracking-wider"
                        style={{ fontFamily: "'Courier Prime', monospace" }}
                      >
                        <Ruler size={14} strokeWidth={3} /> Guide
                      </button>
                    </div>

                    <div className="grid grid-cols-5 gap-3">
                      {["39", "40", "41", "42", "43"].map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`
                            h-14 flex items-center justify-center text-lg font-black border-[3px] border-[#1a1a1a] transition-all duration-200 rounded-none
                            ${
                              selectedSize === size
                                ? "bg-[#1a1a1a] text-[#d4864a] shadow-[4px_4px_0px_0px_rgba(212,134,74,0.5)] -translate-y-1"
                                : "bg-[#e8dcc8] text-[#1a1a1a] hover:bg-[#d4864a] hover:text-[#1a1a1a] hover:shadow-[4px_4px_0px_0px_rgba(26,26,26,0.4)] hover:-translate-y-1"
                            }
                          `}
                          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    {!selectedSize && (
                      <p
                        className="text-xs text-[#3a3a3a] mt-3 font-bold uppercase tracking-wider"
                        style={{ fontFamily: "'Courier Prime', monospace" }}
                      >
                        * Pilih ukuran untuk lanjut
                      </p>
                    )}
                  </div>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-10">
                    <div className="border-[3px] border-[#1a1a1a] bg-[#e8dcc8] p-4 flex items-start gap-3 shadow-[4px_4px_0px_0px_rgba(212,134,74,0.3)] rounded-none">
                      <Shield
                        className="text-[#1a1a1a] shrink-0"
                        size={20}
                        strokeWidth={3}
                      />
                      <div>
                        <h5
                          className="text-sm leading-tight text-[#1a1a1a] font-black uppercase"
                          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                        >
                          Authentic
                        </h5>
                        <p
                          className="text-[10px] text-[#3a3a3a] font-bold mt-1 uppercase tracking-wider"
                          style={{ fontFamily: "'Courier Prime', monospace" }}
                        >
                          100% Original
                        </p>
                      </div>
                    </div>
                    <div className="border-[3px] border-[#1a1a1a] bg-[#e8dcc8] p-4 flex items-start gap-3 shadow-[4px_4px_0px_0px_rgba(212,134,74,0.3)] rounded-none">
                      <Truck
                        className="text-[#1a1a1a] shrink-0"
                        size={20}
                        strokeWidth={3}
                      />
                      <div>
                        <h5
                          className="text-sm leading-tight text-[#1a1a1a] font-black uppercase"
                          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                        >
                          Free Ship
                        </h5>
                        <p
                          className="text-[10px] text-[#3a3a3a] font-bold mt-1 uppercase tracking-wider"
                          style={{ fontFamily: "'Courier Prime', monospace" }}
                        >
                          Seluruh ID
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <div className="mt-auto pt-6 border-t-[3px] border-[#1a1a1a]">
                    <motion.button
                      whileHover={selectedSize ? { scale: 1.02 } : {}}
                      whileTap={selectedSize ? { scale: 0.98 } : {}}
                      className={`
                        w-full py-5 border-[3px] border-[#1a1a1a] text-2xl tracking-widest flex items-center justify-center gap-3 transition-all duration-300 rounded-none font-black uppercase
                        ${
                          selectedSize
                            ? "bg-[#d4864a] text-[#1a1a1a] shadow-[6px_6px_0px_0px_rgba(26,26,26,0.4)] hover:bg-[#1a1a1a] hover:text-[#d4864a]"
                            : "bg-[#1a1a1a]/10 text-[#1a1a1a]/40 cursor-not-allowed"
                        }
                      `}
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      <Zap
                        size={24}
                        strokeWidth={3}
                        className={selectedSize ? "fill-current" : ""}
                      />
                      {selectedSize
                        ? `Add to Cart - Size ${selectedSize}`
                        : "Select Size First"}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductDetail;
