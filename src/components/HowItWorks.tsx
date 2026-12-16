import { motion } from "framer-motion";
import { MessageCircle, ClipboardList, Lightbulb, Wrench } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { useScrollReveal } from "../hooks/useScrollReveal";

const steps = [
  {
    step: "01",
    icon: <MessageCircle size={28} />,
    title: "Contact Us",
    desc: "Reach ABCORP Nigeria Ltd through WhatsApp. Tell us about your property and energy needs — we're ready to help.",
    color: "#F9A825",
    bg: "rgba(249,168,37,0.12)",
  },
  {
    step: "02",
    icon: <ClipboardList size={28} />,
    title: "Discuss Your Needs",
    desc: "Our team takes time to understand your energy requirements, property size and budget to identify the most suitable solution.",
    color: "#2E7D32",
    bg: "rgba(46,125,50,0.12)",
  },
  {
    step: "03",
    icon: <Lightbulb size={28} />,
    title: "Get a Suitable Solution",
    desc: "We discuss the appropriate solar solution for your needs and provide guidance on the right system and estimated costs.",
    color: "#0A1F44",
    bg: "rgba(10,31,68,0.1)",
  },
  {
    step: "04",
    icon: <Wrench size={28} />,
    title: "Installation & Support",
    desc: "Our professional technicians install your solar system efficiently. We also provide ongoing maintenance and technical support.",
    color: "#388E3C",
    bg: "rgba(56,142,60,0.12)",
  },
];

export default function HowItWorks() {
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: "white" }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #F5C518 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            How It Works
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4"
            style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
          >
            Your Journey to{" "}
            <span style={{ color: "#2E7D32" }}>Solar Energy</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Getting started with ABCORP is straightforward. Here's how we work with you from
            first contact to a fully installed solar system.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5"
            style={{ background: "linear-gradient(to right, #F9A825, #2E7D32, #0A1F44, #388E3C)" }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              className="relative flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 } as any}
            >
              {/* Step number circle */}
              <div className="relative mb-6">
                <motion.div
                  className="w-16 h-16 rounded-full flex items-center justify-center relative z-10"
                  style={{ background: step.bg, border: `2px solid ${step.color}`, color: step.color }}
                  whileHover={{ scale: 1.1 } as any}
                >
                  {step.icon}
                </motion.div>
                <div
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white"
                  style={{ background: step.color }}
                >
                  {i + 1}
                </div>
              </div>

              <h3
                className="font-bold text-lg mb-3"
                style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#64748B" }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 } as any}
        >
          <motion.a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold text-white text-base"
            style={{
              background: "linear-gradient(135deg, #2E7D32, #4CAF50)",
              boxShadow: "0 8px 32px rgba(46,125,50,0.35)",
            }}
            whileHover={{ scale: 1.04 } as any}
            whileTap={{ scale: 0.97 } as any}
          >
            <MessageCircle size={20} />
            Start Your Solar Journey Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
