import { useState } from "react";
import { motion } from "framer-motion";
import { contactInfo } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#151515] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D2A35A]/20 to-transparent"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 border border-[#D2A35A]/20 text-[#D2A35A] px-5 py-2.5 mb-6 text-xs font-inter font-semibold tracking-[0.2em] uppercase rounded-full">
            <span className="w-1.5 h-1.5 bg-[#D2A35A] rounded-full"></span>
            Contact
          </div>
          <h2 className="text-5xl md:text-6xl font-cormorant text-white mb-4 tracking-tight font-bold">
            Get in Touch
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-white/[0.03] backdrop-blur-sm p-8 rounded-2xl border border-[#D2A35A]/10">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#D2A35A]/10 border border-[#D2A35A]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-7 h-7 text-[#D2A35A]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-white font-cormorant text-xl font-bold mb-2">
                  Message Sent
                </h3>
                <p className="text-[#E5E5E5]/40 font-inter text-sm">
                  Thank you for reaching out.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[#D2A35A] font-inter font-bold text-xs tracking-wider uppercase mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-[#151515] border border-[#D2A35A]/15 text-[#E5E5E5] font-inter text-sm px-4 py-3 rounded-lg focus:border-[#D2A35A] focus:outline-none transition-colors placeholder:text-[#E5E5E5]/15"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-[#D2A35A] font-inter font-bold text-xs tracking-wider uppercase mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-[#151515] border border-[#D2A35A]/15 text-[#E5E5E5] font-inter text-sm px-4 py-3 rounded-lg focus:border-[#D2A35A] focus:outline-none transition-colors placeholder:text-[#E5E5E5]/15"
                    placeholder="Your email"
                  />
                </div>
                <div>
                  <label className="block text-[#D2A35A] font-inter font-bold text-xs tracking-wider uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#151515] border border-[#D2A35A]/15 text-[#E5E5E5] font-inter text-sm px-4 py-3 rounded-lg focus:border-[#D2A35A] focus:outline-none transition-colors resize-none placeholder:text-[#E5E5E5]/15"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#8B1E2D] text-white font-inter font-bold text-sm tracking-wider uppercase hover:bg-[#A82335] transition-all shadow-lg shadow-[#8B1E2D]/20"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="mt-6 text-center">
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-[#E5E5E5]/20 hover:text-[#D2A35A] transition-colors font-inter text-sm"
            >
              {contactInfo.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
