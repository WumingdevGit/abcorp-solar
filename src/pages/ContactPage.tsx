import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Mail, ChevronDown, Home, Building2, Battery, Wrench, Sun } from "lucide-react";
import PageHero from "../components/PageHero";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { faqs } from "../data/faq";

const quoteOptions = [
  { icon: <Home size={22} />, label: "Residential Solar", sub: "Home solar installation", msg: WHATSAPP_MESSAGES.residential, color: "#1E7B34" },
  { icon: <Building2 size={22} />, label: "Commercial Solar", sub: "Business solar solutions", msg: WHATSAPP_MESSAGES.commercial, color: "#0B1F3E" },
  { icon: <Battery size={22} />, label: "Inverter & Battery", sub: "Power backup systems", msg: WHATSAPP_MESSAGES.inverterBattery, color: "#F5C518" },
  { icon: <Wrench size={22} />, label: "Maintenance", sub: "Technical support", msg: WHATSAPP_MESSAGES.maintenance, color: "#1E7B34" },
  { icon: <Sun size={22} />, label: "Solar Installation", sub: "Panel installation", msg: WHATSAPP_MESSAGES.solarInstallation, color: "#F5C518" },
  { icon: <MessageCircle size={22} />, label: "General Enquiry", sub: "Any other question", msg: WHATSAPP_MESSAGES.general, color: "#0B1F3E" },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(1);
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <>
      <PageHero
        label="Contact ABCORP"
        title="Let's Find the Right"
        highlight="Solar Solution for You."
        subtitle="Reach ABCORP Nigeria Ltd on WhatsApp, by phone or email. Our team is ready to help with your solar energy enquiry."
      />

      {/* Contact methods + Quote options */}
      <section className="section-pad section-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left — contact info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 } as any}
              >
                <span className="label-pill label-pill-green mb-5">Get in Touch</span>
                <h2 className="heading-lg mb-4" style={{ color: "#0B1F3E" }}>
                  Contact ABCORP
                  <br />
                  Nigeria Ltd
                </h2>
                <p className="body-md mb-8" style={{ color: "#64748B" }}>
                  The simplest way to reach us is via WhatsApp. You can also call or send us an
                  email and we'll get back to you as soon as possible.
                </p>

                {/* Contact cards */}
                <div className="space-y-4 mb-8">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:shadow-md group"
                    style={{ background: "#F0FDF4", border: "1px solid rgba(30,123,52,0.2)" }}
                  >
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ background: "#25D366" }}
                    >
                      <MessageCircle size={22} color="white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm mb-0.5" style={{ color: "#0B1F3E" }}>WhatsApp</p>
                      <p className="text-sm" style={{ color: "#1E7B34" }}>+234 708 114 5588</p>
                      <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>Preferred — fastest response</p>
                    </div>
                  </a>

                  <a
                    href="tel:07081145588"
                    className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:shadow-md"
                    style={{ background: "#EFF6FF", border: "1px solid rgba(11,31,62,0.15)" }}
                  >
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ background: "#0B1F3E" }}
                    >
                      <Phone size={20} color="white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm mb-0.5" style={{ color: "#0B1F3E" }}>Phone</p>
                      <p className="text-sm" style={{ color: "#0B1F3E" }}>07081145588</p>
                    </div>
                  </a>

                  <a
                    href="mailto:abcorpsolarenergy@gmail.com"
                    className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:shadow-md"
                    style={{ background: "#FEFCE8", border: "1px solid rgba(245,197,24,0.25)" }}
                  >
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ background: "#F5C518" }}
                    >
                      <Mail size={20} color="#0B1F3E" />
                    </div>
                    <div>
                      <p className="font-bold text-sm mb-0.5" style={{ color: "#0B1F3E" }}>Email</p>
                      <p className="text-sm break-all" style={{ color: "#0B1F3E" }}>
                        abcorpsolarenergy@gmail.com
                      </p>
                    </div>
                  </a>
                </div>

                <motion.a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp w-full"
                  whileHover={{ scale: 1.03 } as any}
                  whileTap={{ scale: 0.97 } as any}
                >
                  <MessageCircle size={18} />
                  Start a WhatsApp Conversation
                </motion.a>
              </motion.div>
            </div>

            {/* Right — enquiry options */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.1 } as any}
              >
                <h3 className="heading-lg mb-2" style={{ color: "#0B1F3E" }}>
                  What Would You Like to Enquire About?
                </h3>
                <p className="body-sm mb-7" style={{ color: "#64748B" }}>
                  Select an option below to open a WhatsApp conversation with a pre-filled message.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quoteOptions.map((opt, i) => (
                    <motion.a
                      key={opt.label}
                      href={buildWhatsAppUrl(opt.msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-premium p-5 flex items-center gap-4 group"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.07, duration: 0.5 } as any}
                      whileHover={{ y: -4 } as any}
                    >
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                        style={{
                          background: opt.color + "14",
                          color: opt.color === "#F5C518" ? "#E6A800" : opt.color,
                        }}
                      >
                        {opt.icon}
                      </div>
                      <div>
                        <p className="font-bold text-sm" style={{ color: "#0B1F3E" }}>
                          {opt.label}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
                          {opt.sub}
                        </p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-pad" style={{ background: "#F7F8FA" }}>
        <div className="container-xl max-w-4xl mx-auto">
          <motion.div
            ref={ref}
            className="text-center mb-12"
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 } as any}
          >
            <span className="label-pill label-pill-navy mb-4">FAQs</span>
            <h2 className="display-md" style={{ color: "#0B1F3E" }}>
              Frequently Asked{" "}
              <span className="text-gradient-green">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.id}
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "white",
                  border: openFaq === faq.id ? "1px solid rgba(30,123,52,0.3)" : "1px solid rgba(0,0,0,0.06)",
                  boxShadow: openFaq === faq.id ? "0 8px 32px rgba(30,123,52,0.08)" : "0 2px 8px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.05 } as any}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span
                    className="font-semibold text-sm md:text-base leading-tight"
                    style={{ color: openFaq === faq.id ? "#1E7B34" : "#0B1F3E" }}
                  >
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.25 } as any}
                    className="shrink-0"
                    style={{ color: openFaq === faq.id ? "#1E7B34" : "#94A3B8" }}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openFaq === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 } as any}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        className="px-6 pb-6 body-sm"
                        style={{
                          color: "#64748B",
                          borderTop: "1px solid rgba(0,0,0,0.05)",
                          paddingTop: "1rem",
                        }}
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-10 p-8 rounded-2xl"
            style={{ background: "linear-gradient(135deg, #0B1F3E, #12295A)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 } as any}
          >
            <p className="font-bold text-white mb-3">Still have questions?</p>
            <p className="body-sm mb-5" style={{ color: "rgba(255,255,255,0.6)" }}>
              Chat directly with our team on WhatsApp for immediate assistance.
            </p>
            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-yellow"
              whileHover={{ scale: 1.04 } as any}
              whileTap={{ scale: 0.96 } as any}
            >
              <MessageCircle size={17} />
              Ask on WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
