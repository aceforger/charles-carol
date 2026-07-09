import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { book } from "../data";

export default function Book() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="book" className="py-24 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/bg-about.png"
          alt="Background"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#1A1A1A]/75"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/60 via-transparent to-[#1A1A1A]/80"></div>
      </div>

      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D2A35A]/20 to-transparent z-[1]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#8B1E2D]/3 rounded-full blur-3xl pointer-events-none z-[1]"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 border border-[#D2A35A]/20 text-[#D2A35A] px-5 py-2.5 mb-6 text-xs font-inter font-semibold tracking-[0.2em] uppercase rounded-full bg-[#151515]/50 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 bg-[#D2A35A] rounded-full"></span>
            The Book
          </div>
          <h2 className="text-5xl md:text-6xl font-cormorant text-white mb-4 tracking-tight font-bold drop-shadow-lg">
            {book.title}
          </h2>
        </motion.div>

        <div
          ref={ref}
          className="grid md:grid-cols-12 gap-10 max-w-6xl mx-auto items-start"
        >
          {/* Book Cover - Left with floating animation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="md:col-span-4 flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-40 h-4 bg-black/30 rounded-full blur-md"></div>
              <div className="relative w-56 h-80 md:w-64 md:h-96 rounded-xl overflow-hidden shadow-2xl border border-[#D2A35A]/10 bg-[#151515]/80 backdrop-blur-sm hover:border-[#D2A35A]/40 transition-all duration-500">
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
                    e.target.parentElement.innerHTML = `<span class="text-4xl font-cormorant text-[#D2A35A]">CC</span>`;
                  }}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Book Details - Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-8 space-y-5"
          >
            <div className="bg-[#151515]/60 backdrop-blur-sm p-7 rounded-2xl border border-[#D2A35A]/10 hover:border-[#D2A35A]/30 transition-all duration-300">
              <p className="text-[#E5E5E5]/70 font-inter text-base leading-relaxed">
                {book.description}
              </p>
            </div>
            <div className="bg-[#151515]/40 backdrop-blur-sm p-7 rounded-2xl border border-[#D2A35A]/10 hover:border-[#D2A35A]/30 transition-all duration-300">
              <p className="text-[#E5E5E5]/50 font-inter text-sm leading-relaxed">
                {book.description2}
              </p>
            </div>
            <div className="bg-[#151515]/30 backdrop-blur-sm p-6 rounded-2xl border-l-2 border-[#8B1E2D]/30">
              <p className="text-[#E5E5E5]/40 font-inter text-sm leading-relaxed italic">
                {book.description3}
              </p>
            </div>

            {/* Themes */}
            <div className="flex flex-wrap gap-2 pt-2">
              {book.themes.map((theme, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-[#D2A35A]/5 text-[#D2A35A] text-xs font-inter font-semibold tracking-wider uppercase border border-[#D2A35A]/15 rounded-full backdrop-blur-sm cursor-default"
                >
                  {theme}
                </motion.span>
              ))}
            </div>

            {/* Purchase Button */}
            {book.purchaseLinks && (
              <div className="pt-2">
                {book.purchaseLinks.map((link, i) => (
                  <motion.a
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#8B1E2D] text-white font-inter font-bold text-sm tracking-wider uppercase hover:bg-[#A82335] transition-all shadow-lg shadow-[#8B1E2D]/20 rounded-xl"
                  >
                    Buy on {link.name}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </motion.a>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
