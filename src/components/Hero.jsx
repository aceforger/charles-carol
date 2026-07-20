import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { authorInfo, book } from "../data";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Typewriter for pen name
  useEffect(() => {
    const text = `by ${authorInfo.penName}`;
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 2000);
        }
      }, 60);
      return () => clearInterval(interval);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Blinking cursor
  useEffect(() => {
    if (!showCursor) return;
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, [showCursor]);

  // Particles
  const particles = [...Array(30)].map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1 + Math.random() * 4,
    delay: Math.random() * 10,
    duration: 6 + Math.random() * 10,
    color: Math.random() > 0.5 ? "#D2A35A" : "#E5E5E5",
  }));

  // Smoke wisps
  const smokeWisps = [...Array(8)].map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 12,
    duration: 15 + Math.random() * 20,
    size: 100 + Math.random() * 200,
  }));

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/bg.png"
          alt="Background"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-[#151515]/80"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#151515]/60 via-transparent to-[#151515]/90"></div>
      </div>

      {/* ===== VIGNETTE ===== */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(21,21,21,0.7) 100%)",
        }}
      ></div>

      {/* ===== DRAMATIC FLASH ===== */}
      <motion.div
        className="absolute inset-0 bg-[#D2A35A] z-[3] pointer-events-none"
        animate={{ opacity: [0, 0, 0.12, 0, 0, 0, 0.06, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          times: [0, 0.1, 0.12, 0.15, 0.5, 0.7, 0.72, 1],
        }}
      ></motion.div>

      {/* ===== GOLDEN STREAKS ===== */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`streak-${i}`}
          className="absolute z-[2] pointer-events-none"
          style={{
            top: `${15 + i * 25}%`,
            left: "-10%",
            width: "30%",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(210,163,90,0.4), transparent)",
          }}
          animate={{
            x: ["0%", "500%"],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 8 + i * 3,
            repeat: Infinity,
            delay: i * 2,
            ease: "easeInOut",
          }}
        ></motion.div>
      ))}

      {/* ===== GOLD SMOKE WISPS ===== */}
      {smokeWisps.map((wisp) => (
        <motion.div
          key={`smoke-${wisp.id}`}
          className="absolute bottom-0 z-[1] pointer-events-none"
          style={{
            left: `${wisp.x}%`,
            width: `${wisp.size}px`,
            height: `${wisp.size}px`,
            background:
              "radial-gradient(ellipse, rgba(210,163,90,0.06) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
          animate={{
            y: [0, -300],
            x: [0, (Math.random() - 0.5) * 80],
            opacity: [0, 0.4, 0],
            scale: [0.8, 1.5, 2],
          }}
          transition={{
            duration: wisp.duration,
            repeat: Infinity,
            delay: wisp.delay,
            ease: "easeOut",
          }}
        ></motion.div>
      ))}

      {/* ===== CRIMSON SMOKE WISPS ===== */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`crimson-smoke-${i}`}
          className="absolute bottom-0 z-[1] pointer-events-none"
          style={{
            left: `${20 + i * 18}%`,
            width: `${120 + Math.random() * 180}px`,
            height: `${120 + Math.random() * 180}px`,
            background:
              "radial-gradient(ellipse, rgba(139,30,45,0.08) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
          animate={{
            y: [0, -200],
            x: [0, (Math.random() - 0.5) * 60],
            opacity: [0, 0.3, 0],
            scale: [0.6, 1.3, 1.8],
          }}
          transition={{
            duration: 12 + i * 3,
            repeat: Infinity,
            delay: i * 3,
            ease: "easeOut",
          }}
        ></motion.div>
      ))}

      {/* ===== DECORATIVE QUOTE MARKS ===== */}
      <div className="absolute top-16 left-8 text-[180px] font-cormorant text-[#D2A35A]/4 leading-none select-none pointer-events-none z-[1]">
        "
      </div>
      <div className="absolute bottom-10 right-8 text-[180px] font-cormorant text-[#8B1E2D]/3 leading-none select-none pointer-events-none z-[1]">
        "
      </div>

      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(#D2A35A 1px, transparent 1px), linear-gradient(90deg, #D2A35A 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      ></div>

      {/* Ambient glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#D2A35A]/5 rounded-full blur-3xl pointer-events-none z-[1] animate-pulse-glow"></div>
      <div
        className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#8B1E2D]/5 rounded-full blur-3xl pointer-events-none z-[1] animate-pulse-glow"
        style={{ animationDelay: "1.5s" }}
      ></div>

      {/* Pulsing crimson glow behind book */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-1/4 w-72 h-72 bg-[#8B1E2D]/10 rounded-full blur-3xl pointer-events-none z-[1]"
      ></motion.div>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={`particle-${p.id}`}
          className="absolute rounded-full pointer-events-none z-[2]"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.x}%`,
            top: `${p.y}%`,
            backgroundColor: p.color,
            boxShadow:
              p.color === "#D2A35A"
                ? "0 0 8px rgba(210,163,90,0.5)"
                : "0 0 4px rgba(255,255,255,0.3)",
          }}
          animate={{
            opacity: [0, 0.9, 0],
            y: [0, -100],
            x: [0, (Math.random() - 0.5) * 30],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut",
          }}
        ></motion.div>
      ))}

      {/* Bottom smoke/mist */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#151515] via-[#151515]/80 to-transparent pointer-events-none z-[1]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 border border-[#D2A35A]/20 text-[#D2A35A] px-4 py-2 mb-8 text-xs font-inter font-semibold tracking-[0.2em] uppercase rounded-full bg-[#151515]/50 backdrop-blur-sm animate-border-glow"
            >
              <span className="w-1.5 h-1.5 bg-[#D2A35A] rounded-full animate-pulse"></span>
              Erotic Thriller
            </motion.div>

            {/* Title with text reveal */}
            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
              transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
              className="text-5xl md:text-6xl lg:text-7xl font-cormorant mb-3 leading-tight tracking-tight font-bold drop-shadow-lg"
            >
              <span className="text-[#D2A35A]">A Momentary</span>
              <br />
              <span className="text-white">Lapse of</span>
              <br />
              <span className="text-[#8B1E2D]">Reason</span>
            </motion.h1>

            {/* Typewriter Pen Name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl text-[#D2A35A] font-playfair italic mb-6 min-h-[36px]"
            >
              {displayText}
              {showCursor && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-[3px] h-6 bg-[#D2A35A] ml-1 align-middle"
                ></motion.span>
              )}
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="w-16 h-[2px] bg-gradient-to-r from-[#D2A35A] to-transparent mb-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </motion.div>

            {/* Enhanced Quote */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-base text-[#E5E5E5]/70 font-inter leading-relaxed mb-4 max-w-lg border-l-2 border-[#8B1E2D]/50 pl-6 py-3 bg-[#8B1E2D]/5 rounded-r-lg"
            >
              "{authorInfo.heroSubquote}"
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4 mt-8"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#book"
                onClick={(e) => handleScroll(e, "#book")}
                className="px-8 py-4 bg-[#8B1E2D] text-white font-inter font-bold hover:bg-[#A82335] transition-all duration-300 text-center text-sm tracking-wider uppercase shadow-lg shadow-[#8B1E2D]/20 rounded-lg relative overflow-hidden group"
              >
                <span className="relative z-10">Explore the Book</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#about"
                onClick={(e) => handleScroll(e, "#about")}
                className="px-8 py-4 border border-[#D2A35A]/30 text-[#D2A35A] font-inter font-bold hover:border-[#D2A35A] hover:bg-[#D2A35A]/5 transition-all duration-300 text-center text-sm tracking-wider uppercase bg-[#151515]/50 backdrop-blur-sm rounded-lg"
              >
                About the Author
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT - Book Cover with Spin → Stop → Pulse */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            className="hidden md:flex justify-center"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-6 rounded-2xl border border-[#D2A35A]/10"
              ></motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-10 rounded-2xl border border-[#8B1E2D]/5"
              ></motion.div>

              <div className="absolute -inset-8 bg-[#D2A35A]/5 rounded-2xl blur-2xl animate-pulse-glow"></div>

              <motion.div
                animate={{
                  rotateY: [0, 360, 360, 360, 360],
                  scale: [1, 1, 1, 1.03, 1, 1.03, 1],
                }}
                transition={{
                  duration: 5,
                  times: [0, 0.15, 0.3, 0.5, 0.65, 0.82, 1],
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
                style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
                className="relative w-64 h-88 md:w-72 md:h-96 rounded-xl overflow-hidden shadow-2xl border border-[#D2A35A]/10 bg-[#151515]/80 backdrop-blur-sm"
              >
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-contain p-4"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.classList.add(
                      "flex",
                      "items-center",
                      "justify-center",
                    );
                    e.target.parentElement.innerHTML = `
                      <div class="text-center p-8">
                        <span class="text-5xl font-cormorant text-[#D2A35A] font-bold">CC</span>
                        <div class="w-10 h-[2px] bg-[#D2A35A] mx-auto mt-3"></div>
                        <p class="text-[#E5E5E5]/40 text-xs font-inter mt-2">A Momentary Lapse of Reason</p>
                      </div>
                    `;
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
