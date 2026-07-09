import { motion } from "framer-motion";
import { authorInfo, navLinks, contactInfo } from "../data";

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-[#1A1A1A] border-t border-[#D2A35A]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        {/* Stripe Payment Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex justify-center"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-gradient-to-r from-[#D2A35A] via-[#E8C97A] to-[#D2A35A]
              text-[#151515] text-lg md:text-xl font-inter font-bold py-5 px-10 md:py-6 md:px-16
              rounded-full
              shadow-xl shadow-[#D2A35A]/15
              transform transition-all duration-300
              hover:shadow-2xl hover:shadow-[#D2A35A]/30 hover:scale-105
              animate-pulse tracking-[0.15em] uppercase
              border border-[#E8C97A]/30
            "
          >
            ✦ Launch & Go-Live Portal ✦
          </motion.a>
        </motion.div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D2A35A]/30 to-transparent"></div>
          <span className="text-[#D2A35A]/30 text-sm">✦</span>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D2A35A]/30 to-transparent"></div>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <h3 className="font-cormorant text-xl text-[#D2A35A] font-bold mb-2">
              {authorInfo.penName}
            </h3>
            <p className="text-[#E5E5E5]/30 font-inter text-sm">
              {authorInfo.name}
            </p>
            <div className="w-8 h-[2px] bg-[#D2A35A] mt-4"></div>
          </div>

          <div>
            <h4 className="text-[#D2A35A] font-inter font-bold text-xs tracking-wider uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-[#E5E5E5]/30 hover:text-[#D2A35A] transition-colors font-inter text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#D2A35A]/0 group-hover:bg-[#D2A35A] transition-all"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#D2A35A] font-inter font-bold text-xs tracking-wider uppercase mb-4">
              Contact
            </h4>
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-[#E5E5E5]/30 hover:text-[#D2A35A] transition-colors font-inter text-sm"
            >
              {contactInfo.email}
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#D2A35A]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#E5E5E5]/15 font-inter text-xs">
            &copy; {new Date().getFullYear()} {authorInfo.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[#D2A35A]/20 text-xs">✦</span>
            <p className="text-[#E5E5E5]/10 font-cormorant italic text-xs">
              "A Momentary Lapse of Reason"
            </p>
            <span className="text-[#D2A35A]/20 text-xs">✦</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
