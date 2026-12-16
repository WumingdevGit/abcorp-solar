import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

export default function HomeFinalCTA() {
  const { ref, isInView } = useScrollReveal(0.1);

  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #071428 0%, #0B1F3E 60%, #0d2a12 100%)" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/commercial-solar.jpg')" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(7,20,40,0.92) 0%, rgba(11,31,62,0.88) 100%)",
        }}
      />

      {/* Animated rings */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border"
            style={{
              width: `${200 + i * 150}px`,
              height: `${200 + i * 150}px`,
              borderColor: i === 1 ? "rgba(245,197,24,0.15)" : "rgba(30,123,52,0.1)",
            }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            } as any}
          />
        ))}
      </div>

      <div className="container-xl relative z-10 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 } as any}
        >
          <span className="label-pill label-pill-yellow mb-7 mx-auto" style={{ display: "inline-flex" }}>
            Get Started Today
          </span>

          <h2
            className="display-lg text-white mb-6"
            style={{ maxWidth: "800px", margin: "0 auto 1.5rem" }}
          >
            Ready to Power a{" "}
            <span style={{ color: "#F5C518" }}>Brighter Future?</span>
          </h2>

          <p
            className="body-lg mb-10 max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.72)" }}
          >
            Let's find the right solar energy solution for your home or business.
            Speak with ABCORP Nigeria Ltd today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              whileHover={{ scale: 1.05 } as any}
              whileTap={{ scale: 0.96 } as any}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat With Us on WhatsApp
            </motion.a>

            <motion.a
              href="tel:07081145588"
              className="btn btn-outline-white btn-lg"
              whileHover={{ scale: 1.03 } as any}
              whileTap={{ scale: 0.96 } as any}
            >
              <Phone size={20} />
              Call Us Today
            </motion.a>
          </div>

          {/* Contact row */}
          <div
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            <a href="tel:07081145588" className="hover:text-white/70 transition-colors">
              📞 07081145588
            </a>
            <span>·</span>
            <a
              href="mailto:abcorpsolarenergy@gmail.com"
              className="hover:text-white/70 transition-colors"
            >
              ✉️ abcorpsolarenergy@gmail.com
            </a>
            <span>·</span>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors"
            >
              💬 WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
