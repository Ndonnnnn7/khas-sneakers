import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiArrowRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", targetId: "home" },
  { name: "Collection", targetId: "collection" },
  { name: "About", targetId: "about" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (targetId) => {
    setIsOpen(false);

    if (location.pathname !== "/") {
      navigate("/#" + targetId);
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", "/#" + targetId);
      } else {
        console.warn(
          `Elemen dengan id="${targetId}" tidak ditemukan di halaman ini!`,
        );
      }
    }
  };

  return (
    <>
      {/* MATCHING FONTS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Courier+Prime:wght@400;700&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Oswald:wght@400;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
      `}</style>

      <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-6 px-4 pointer-events-none">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className={`
            relative flex items-center justify-between 
            bg-[#fff6ed] backdrop-blur-sm
            border-[3px] border-[#1e1e1e]
            shadow-[6px_6px_0px_0px_rgba(30,30,30,0.3)]
            rounded-none
            transition-all duration-500 ease-in-out
            pointer-events-auto
            ${scrolled ? "w-[95%] md:w-[70%] py-3 px-6" : "w-[95%] max-w-6xl py-4 px-8"}
          `}
        >
          {/* Paper texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-multiply"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Corner accents */}
          <div className="absolute top-2 left-2 w-3 h-3 border-l-[2px] border-t-[2px] border-[#ffa437] opacity-60"></div>
          <div className="absolute bottom-2 right-2 w-3 h-3 border-r-[2px] border-b-[2px] border-[#ffa437] opacity-60"></div>

          {/* === LOGO IMAGE & TEXT === */}
          <button
            onClick={() => scrollToSection("home")}
            className="relative flex items-center gap-3 z-10 hover:scale-105 transition-transform duration-300 group"
          >
            {/* GANTI "/logo.png" SESUAI DENGAN NAMA FILE LOGO ANDA DI FOLDER PUBLIC */}
            <img
              src="/Logo.png"
              alt="Khas Sneakers Logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
            {/* Teks "KHAS." */}
            <span
              className="text-2xl md:text-3xl font-black tracking-tighter text-[#1e1e1e] group-hover:text-[#ffa437] transition-colors duration-300"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              KHAS
              <span className="text-[#ffa437] group-hover:text-[#1e1e1e]">
                .
              </span>
            </span>
          </button>

          {/* DESKTOP MENU - Typewriter Style */}
          <div
            className="hidden md:flex items-center gap-8 z-10"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            {navLinks.map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.targetId)}
                className="relative group py-2 px-1"
              >
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#1e1e1e]/80 group-hover:text-[#1e1e1e] transition-colors duration-300">
                  {item.name}
                </span>

                {/* Rough underline */}
                <span
                  className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#ffa437] transition-all duration-300 group-hover:w-full"
                  style={{
                    clipPath:
                      "polygon(0 50%, 10% 20%, 30% 70%, 50% 40%, 70% 60%, 90% 30%, 100% 50%)",
                  }}
                />

                {/* Number badge */}
                <span
                  className="absolute -top-2 -right-2 w-4 h-4 bg-[#1e1e1e] text-[#ffa437] text-[8px] font-bold rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          {/* ACTION BUTTON - Brutalist */}
          <div className="hidden md:flex items-center gap-4 z-10">
            <button
              onClick={() => scrollToSection("collection")}
              className="bg-[#1e1e1e] text-[#fff6ed] px-6 py-3 rounded-none font-bold text-xs uppercase tracking-wider hover:bg-[#ffa437] hover:text-[#1e1e1e] transition-all duration-300 flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(255,164,55,0.5)] hover:shadow-[6px_6px_0px_0px_rgba(255,164,55,0.7)] hover:-translate-y-0.5 border-[2px] border-[#1e1e1e]"
              style={{ fontFamily: "'Courier Prime', monospace" }}
            >
              Belanja <FiArrowRight strokeWidth={3} />
            </button>
          </div>

          {/* MOBILE MENU TOGGLE - Brutalist */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 bg-[#ffa437] border-[2px] border-[#1e1e1e] rounded-none shadow-[3px_3px_0px_0px_rgba(30,30,30,0.3)] hover:shadow-[4px_4px_0px_0px_rgba(30,30,30,0.4)] hover:-translate-y-0.5 transition-all duration-300 z-10"
          >
            {isOpen ? (
              <FiX size={20} className="text-[#1e1e1e]" strokeWidth={3} />
            ) : (
              <FiMenu size={20} className="text-[#1e1e1e]" strokeWidth={3} />
            )}
          </button>

          {/* Distressed corner */}
          <div className="absolute bottom-2 left-2 w-4 h-4 bg-[#ffa437] opacity-20"></div>
        </motion.div>
      </nav>

      {/* MOBILE MENU OVERLAY - Vintage Magazine */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#111111] md:hidden overflow-hidden"
          >
            {/* Background texture */}
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Decorative elements */}
            <div className="absolute top-10 right-10 w-32 h-32 border-[2px] border-[#ffa437]/20 rounded-full"></div>
            <div className="absolute bottom-20 left-10 w-40 h-40 border-[2px] border-[#ffa437]/20 transform rotate-45"></div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="flex flex-col items-center gap-8 text-center w-full px-6 relative z-10"
            >
              {/* Menu items */}
              {navLinks.map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  onClick={() => scrollToSection(item.targetId)}
                  className="relative group"
                >
                  {/* Number badge */}
                  <span
                    className="absolute -left-12 top-1/2 -translate-y-1/2 text-5xl font-black text-[#ffa437] opacity-10 group-hover:opacity-20 transition-opacity"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative">
                    {/* Shadow layer */}
                    <span
                      className="absolute text-5xl font-black text-[#ffa437] opacity-10 translate-x-2 translate-y-2 uppercase tracking-tighter"
                      style={{ fontFamily: "'Anton', sans-serif" }}
                    >
                      {item.name}
                    </span>

                    {/* Main text */}
                    <span
                      className="relative text-5xl font-black text-[#fff6ed] group-hover:text-[#ffa437] uppercase tracking-tighter transition-all duration-300 inline-block group-hover:translate-x-2"
                      style={{
                        fontFamily: "'Anton', sans-serif",
                        textShadow: "3px 3px 0px rgba(255,164,55,0.2)",
                      }}
                    >
                      {item.name}
                    </span>
                  </div>

                  {/* Rough underline */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    className="h-[4px] bg-[#ffa437] mt-2 origin-left"
                    style={{
                      clipPath:
                        "polygon(0 50%, 10% 20%, 20% 70%, 30% 40%, 40% 60%, 50% 30%, 60% 70%, 70% 40%, 80% 60%, 90% 30%, 100% 50%)",
                    }}
                  />
                </motion.button>
              ))}

              {/* CTA Button */}
              <motion.button
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => scrollToSection("collection")}
                className="mt-8 bg-[#ffa437] text-[#1e1e1e] w-full max-w-xs py-5 rounded-none font-black text-lg uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(255,164,55,0.3)] hover:shadow-[8px_8px_0px_0px_rgba(255,164,55,0.4)] hover:-translate-y-1 transition-all duration-300 flex justify-center items-center gap-3 border-[3px] border-[#1e1e1e] relative overflow-hidden"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {/* Paper texture */}
                <div
                  className="absolute inset-0 opacity-[0.1]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' /%3E%3C/filter%3E%3Crect width='50' height='50' filter='url(%23paper)'/%3E%3C/svg%3E")`,
                  }}
                />
                <span className="relative z-10">Belanja Sekarang</span>
                <FiArrowRight strokeWidth={3} className="relative z-10" />

                {/* Corner accent */}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#1e1e1e] opacity-40"></div>
              </motion.button>

              {/* Close hint */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-4 text-xs uppercase tracking-[0.3em] text-[#ffa437]/50 font-bold"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Tap anywhere to close
              </motion.p>
            </motion.div>

            {/* Tap anywhere to close */}
            <div
              className="absolute inset-0 z-0"
              onClick={() => setIsOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
