import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function ContactCTA() {
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <section
      className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #071530 0%, #0A1F44 60%, #0d2a10 100%)" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/commercial-solar.jpg')" }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(7,21,48,0.9) 0%, rgba(10,31,68,0.85) 100%)",
        }}
      />

      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,197,24,0.15) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" } as any}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(46,125,50,0.1) 0%, transparent 70%)" }}
          animate={{ scale: [1.15, 1, 1.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" } as any}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 } as any}
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6"
            style={{
              background: "rgba(245,197,24,0.15)",
              color: "#F5C518",
              border: "1px solid rgba(245,197,24,0.3)",
            }}
          >
            Get Started Today
          </span>

          <h2
            className="font-black text-white mb-6 leading-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Ready to Power a{" "}
            <span style={{ color: "#F5C518" }}>Brighter Future?</span>
          </h2>

          <p
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Let's find the right solar energy solution for your home or business. Speak with
            ABCORP Nigeria Ltd today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-10 py-4 rounded-full font-bold text-base"
              style={{
                background: "linear-gradient(135deg, #2E7D32, #4CAF50)",
                color: "white",
                boxShadow: "0 8px 32px rgba(46,125,50,0.5)",
              }}
              whileHover={{ scale: 1.05 } as any}
              whileTap={{ scale: 0.97 } as any}
            >
              <MessageCircle size={22} />
              Chat With Us on WhatsApp
            </motion.a>

            <motion.a
              href="tel:07081145588"
              className="flex items-center gap-3 px-10 py-4 rounded-full font-bold text-base text-white"
              style={{
                border: "2px solid rgba(255,255,255,0.35)",
                background: "rgba(255,255,255,0.08)",
              }}
              whileHover={{ background: "rgba(255,255,255,0.15)" } as any}
              whileTap={{ scale: 0.97 } as any}
            >
              <Phone size={20} />
              Call Us Today
            </motion.a>
          </div>

          {/* Contact details */}
          <motion.div
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm"
            style={{ color: "rgba(255,255,255,0.5)" }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 } as any}
          >
            <a href="tel:07081145588" className="hover:text-white/80 transition-colors">
              📞 07081145588
            </a>
            <span className="hidden sm:block">|</span>
            <a
              href="mailto:abcorpsolarenergy@gmail.com"
              className="hover:text-white/80 transition-colors"
            >
              ✉️ abcorpsolarenergy@gmail.com
            </a>
            <span className="hidden sm:block">|</span>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition-colors"
            >
              💬 WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
