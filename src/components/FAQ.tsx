import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { faqs } from "../data/faq";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <section className="py-16 md:py-24" style={{ background: "#F8FAFC" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 } as any}
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4"
            style={{
              background: "rgba(10,31,68,0.08)",
              color: "#0A1F44",
              border: "1px solid rgba(10,31,68,0.15)",
            }}
          >
            FAQs
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4"
            style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
          >
            Frequently Asked{" "}
            <span style={{ color: "#2E7D32" }}>Questions</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Find answers to common questions about ABCORP's solar energy solutions. Have more
            questions? Contact us directly on WhatsApp.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.id}
              className="rounded-2xl overflow-hidden"
              style={{
                background: "white",
                border: openId === faq.id ? "1px solid rgba(46,125,50,0.3)" : "1px solid rgba(0,0,0,0.06)",
                boxShadow: openId === faq.id ? "0 8px 32px rgba(46,125,50,0.1)" : "0 2px 12px rgba(0,0,0,0.04)",
                transition: "all 0.3s ease",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 } as any}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span
                  className="font-semibold text-sm md:text-base leading-tight"
                  style={{ color: openId === faq.id ? "#2E7D32" : "#0A1F44" }}
                >
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.25 } as any}
                  className="shrink-0"
                  style={{ color: openId === faq.id ? "#2E7D32" : "#94A3B8" }}
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 } as any}
                    style={{ overflow: "hidden" }}
                  >
                    <div
                      className="px-6 pb-5 text-sm leading-relaxed"
                      style={{ color: "#64748B", borderTop: "1px solid rgba(0,0,0,0.05)" }}
                    >
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          className="mt-10 text-center p-8 rounded-2xl"
          style={{
            background: "linear-gradient(135deg, #0A1F44, #132952)",
            boxShadow: "0 16px 48px rgba(10,31,68,0.2)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 } as any}
        >
          <h3 className="font-bold text-xl text-white mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
            Still Have Questions?
          </h3>
          <p className="text-white/60 text-sm mb-6 max-w-md mx-auto">
            Our team is happy to answer any questions you have about our solar energy solutions.
            Chat with us directly on WhatsApp.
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
            Ask Us on WhatsApp
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
