import { motion } from "framer-motion";
import { MessageCircle, ClipboardList, Lightbulb, Wrench } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const steps = [
  {
    num: "01",
    icon: <MessageCircle size={24} />,
    title: "Contact Us",
    desc: "Reach ABCORP via WhatsApp. Tell us about your energy needs — residential or commercial.",
    color: "#F5C518",
  },
  {
    num: "02",
    icon: <ClipboardList size={24} />,
    title: "Discuss Your Needs",
    desc: "Our team takes time to understand your property, energy requirements and budget.",
    color: "#1E7B34",
  },
  {
    num: "03",
    icon: <Lightbulb size={24} />,
    title: "Get Your Solution",
    desc: "We propose a suitable solar solution and provide guidance on the right system for you.",
    color: "#F5C518",
  },
  {
    num: "04",
    icon: <Wrench size={24} />,
    title: "Installation & Support",
    desc: "Professional installation by our trained technicians, plus ongoing maintenance and support.",
    color: "#1E7B34",
  },
];

export default function HomeHowItWorks() {
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #071428 0%, #0B1F3E 100%)" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div
          className="absolute -right-40 top-20 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, #F5C518 0%, transparent 70%)" }}
        />
        <div
          className="absolute -left-20 bottom-20 w-64 h-64 rounded-full"
          style={{ background: "radial-gradient(circle, #1E7B34 0%, transparent 70%)" }}
        />
      </div>

      <div className="container-xl relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          className="max-w-xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 } as any}
        >
          <span className="label-pill label-pill-yellow mb-5">How It Works</span>
          <h2 className="display-md text-white mb-4">
            Your Path to
            <br />
            <span style={{ color: "#F5C518" }}>Solar Independence</span>
          </h2>
          <p className="body-lg" style={{ color: "rgba(255,255,255,0.65)" }}>
            Getting started with ABCORP is straightforward. Here's the journey from first
            contact to a fully installed solar system.
          </p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 } as any}
            >
              {/* Connector line (desktop) */}
              <div className="relative">
                <div
                  className="card-dark p-7 h-full"
                  style={{ position: "relative" }}
                >
                  {/* Step number */}
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{
                        background: step.color + "18",
                        border: `1px solid ${step.color}30`,
                        color: step.color,
                      }}
                    >
                      {step.icon}
                    </div>
                    <span
                      className="font-black text-5xl opacity-10"
                      style={{
                        color: step.color,
                        fontFamily: "Poppins, sans-serif",
                        lineHeight: 1,
                      }}
                    >
                      {step.num}
                    </span>
                  </div>

                  <h3
                    className="font-bold text-white text-lg mb-3"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="body-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                    {step.desc}
                  </p>

                  {/* Bottom color bar */}
                  <div
                    className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full"
                    style={{ background: step.color, opacity: 0.4 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 } as any}
        >
          <motion.a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-yellow btn-lg"
            whileHover={{ scale: 1.04 } as any}
            whileTap={{ scale: 0.96 } as any}
          >
            <MessageCircle size={20} />
            Start Your Solar Journey
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
