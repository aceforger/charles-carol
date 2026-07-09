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

      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D2A35A]/20 to-transparent z-[1]"></div>
      <div className="absolute top-20 right-10 w-60 h-60 bg-[#D2A35A]/3 rounded-full blur-3xl pointer-events-none z-[1]"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#8B1E2D]/3 rounded-full blur-3xl pointer-events-none z-[1]"></div>

      <div className="relative z-10 w-full py-20 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 border border-[#D2A35A]/20 text-[#D2A35A] px-5 py-2.5 mb-6 text-xs font-inter font-semibold tracking-[0.2em] uppercase rounded-full bg-[#151515]/50 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 bg-[#D2A35A] rounded-full"></span>
              About the Author
            </div>
            <h2 className="text-5xl md:text-6xl font-cormorant text-white mb-4 tracking-tight font-bold drop-shadow-lg">
              {authorInfo.penName}
            </h2>
            <p className="text-[#E5E5E5]/40 font-inter text-sm">
              {authorInfo.name}
            </p>
          </motion.div>

          <div
            ref={ref}
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="md:col-span-2 bg-[#151515]/60 backdrop-blur-sm p-8 rounded-2xl border border-[#D2A35A]/10"
            >
              <p className="text-[#E5E5E5]/60 font-inter text-base leading-relaxed">
                {authorInfo.bio}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-3 justify-center md:justify-start content-start"
            >
              {authorInfo.roles.map((role, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="px-5 py-3 bg-[#D2A35A]/5 text-[#D2A35A] text-sm font-inter font-bold border border-[#D2A35A]/15 hover:border-[#D2A35A]/40 hover:bg-[#D2A35A]/10 transition-all rounded-lg cursor-default h-fit backdrop-blur-sm"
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
