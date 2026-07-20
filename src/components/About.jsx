import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { authorInfo } from "../data";

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="about"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/bg-author.png"
          alt="Background"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-[#151515]/80"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#151515]/60 via-transparent to-[#151515]/85"></div>
      </div>

      {/* Ambient glows */}
      <div className="absolute top-20 right-10 w-60 h-60 bg-[#D2A35A]/3 rounded-full blur-3xl pointer-events-none z-[1] animate-pulse-glow"></div>
      <div
        className="absolute bottom-20 left-10 w-72 h-72 bg-[#8B1E2D]/3 rounded-full blur-3xl pointer-events-none z-[1] animate-pulse-glow"
        style={{ animationDelay: "1.5s" }}
      ></div>
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-[#D2A35A]/2 rounded-full blur-2xl pointer-events-none z-[1]"></div>

      {/* Gold particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={`about-particle-${i}`}
          className="absolute rounded-full pointer-events-none z-[2]"
          style={{
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            backgroundColor: Math.random() > 0.5 ? "#D2A35A" : "#E5E5E5",
          }}
          animate={{
            opacity: [0, 0.8, 0],
            y: [0, -60],
            x: [0, (Math.random() - 0.5) * 15],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 6,
            ease: "easeOut",
          }}
        />
      ))}

      <div className="relative z-10 w-full py-20 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 border border-[#D2A35A]/20 text-[#D2A35A] px-5 py-2.5 mb-6 text-xs font-inter font-semibold tracking-[0.2em] uppercase rounded-full bg-[#151515]/50 backdrop-blur-sm animate-border-glow">
              <span className="w-1.5 h-1.5 bg-[#D2A35A] rounded-full animate-pulse"></span>
              About the Author
            </div>
            <h2 className="text-5xl md:text-6xl font-cormorant text-white mb-4 tracking-tight font-bold drop-shadow-lg">
              {authorInfo.penName}
            </h2>
            <p className="text-[#E5E5E5]/40 font-inter text-sm">
              {authorInfo.name}
            </p>
            <div className="w-16 h-[2px] bg-gradient-to-r from-[#D2A35A] to-transparent mx-auto mt-6"></div>
          </motion.div>

          {/* Bio Content */}
          <div ref={ref} className="max-w-3xl mx-auto space-y-6">
            {/* Main Bio Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="bg-[#151515]/60 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-[#D2A35A]/10 shadow-lg hover:border-[#D2A35A]/30 transition-all duration-500 group"
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#D2A35A]/5 to-transparent rounded-bl-3xl"></div>

              <div className="flex items-start gap-4 relative">
                <div className="w-12 h-12 bg-gradient-to-br from-[#D2A35A] to-[#8B1E2D] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[#E5E5E5]/70 font-inter text-base leading-relaxed">
                    {authorInfo.bio}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Writing Style Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#151515]/40 backdrop-blur-sm p-8 rounded-2xl border-l-4 border-[#D2A35A] shadow-lg hover:border-[#D2A35A]/60 transition-all duration-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#8B1E2D]/10 rounded-full flex items-center justify-center border border-[#8B1E2D]/20">
                  <svg
                    className="w-4 h-4 text-[#D2A35A]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-[#D2A35A] font-inter font-bold text-sm tracking-wider uppercase">
                  The Writing Style
                </span>
              </div>
              <p className="text-[#E5E5E5]/50 font-inter text-sm leading-relaxed">
                Suspenseful, erotic, romantic, dangerous, dramatic — to humorous
                (dark and light). Sometimes sarcastic. This book is a mixture of
                all of that.
              </p>
            </motion.div>

            {/* Spectrum Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2 justify-center"
            >
              {[
                "Suspenseful",
                "Erotic",
                "Romantic",
                "Dangerous",
                "Dramatic",
                "Humorous",
                "Dark",
                "Light",
                "Sarcastic",
              ].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="px-4 py-2 bg-gradient-to-br from-[#D2A35A]/10 to-[#8B1E2D]/10 text-[#D2A35A] text-xs font-inter font-bold border border-[#D2A35A]/20 hover:border-[#D2A35A]/50 hover:bg-[#D2A35A]/20 transition-all rounded-full backdrop-blur-sm cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            {/* Roles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-3 justify-center pt-4"
            >
              {authorInfo.roles.map((role, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="px-6 py-3 bg-[#151515]/60 backdrop-blur-sm text-[#D2A35A] text-sm font-inter font-bold border border-[#D2A35A]/15 hover:border-[#D2A35A]/40 hover:bg-[#D2A35A]/10 transition-all rounded-lg cursor-default shadow-lg"
                >
                  {role}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
