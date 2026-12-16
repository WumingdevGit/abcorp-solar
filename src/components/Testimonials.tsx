import { motion } from "framer-motion";
import { Star, MessageCircle, Quote } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Testimonials() {
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <section className="py-16 md:py-24" style={{ background: "#F8FAFC" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 } as any}
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4"
            style={{
              background: "rgba(46,125,50,0.1)",
              color: "#2E7D32",
              border: "1px solid rgba(46,125,50,0.2)",
            }}
          >
            Customer Feedback
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4"
            style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
          >
            What Our Customers{" "}
            <span style={{ color: "#2E7D32" }}>Are Saying</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Genuine customer testimonials will be featured here. Contact ABCORP Nigeria Ltd to
            discuss your solar energy requirements and experience our professional service firsthand.
          </p>
        </motion.div>

        {/* Placeholder testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="rounded-2xl p-6"
              style={{
                background: "white",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 } as any}
            >
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill="#F5C518" color="#F5C518" />
                ))}
              </div>
              <Quote size={24} color="#E2E8F0" className="mb-3" />
              <div
                className="h-24 rounded-xl mb-4 flex items-center justify-center"
                style={{ background: "#F1F5F9", border: "2px dashed #CBD5E1" }}
              >
                <p className="text-xs text-center px-4" style={{ color: "#94A3B8" }}>
                  Customer testimonial will appear here
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "#E2E8F0" }}
                >
                  <span className="text-sm font-bold" style={{ color: "#94A3B8" }}>?</span>
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "#94A3B8" }}>
                    Customer Name
                  </p>
                  <p className="text-xs" style={{ color: "#CBD5E1" }}>
                    Location, Nigeria
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to leave feedback */}
        <motion.div
          className="text-center rounded-2xl p-8 md:p-12"
          style={{
            background: "linear-gradient(135deg, #0A1F44, #132952)",
            boxShadow: "0 16px 48px rgba(10,31,68,0.2)",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 } as any}
        >
          <h3
            className="font-black text-2xl md:text-3xl text-white mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Have You Worked With ABCORP?
          </h3>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            We'd love to hear about your experience with our solar energy solutions. Contact us
            on WhatsApp to share your feedback or to get started with a new solar project.
          </p>
          <motion.a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm"
            style={{ background: "#F5C518", color: "#0A1F44" }}
            whileHover={{ scale: 1.04 } as any}
            whileTap={{ scale: 0.97 } as any}
          >
            <MessageCircle size={18} />
            Chat With Us on WhatsApp
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
