import { motion } from "framer-motion";
import { MessageCircle, Home, Building2, Battery, Wrench } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { useScrollReveal } from "../hooks/useScrollReveal";

const quoteOptions = [
  {
    icon: <Home size={28} />,
    title: "Residential Enquiry",
    desc: "Solar solutions for your home — apartments, houses and estates.",
    message: WHATSAPP_MESSAGES.residential,
    color: "#2E7D32",
    bg: "rgba(46,125,50,0.1)",
  },
  {
    icon: <Building2 size={28} />,
    title: "Commercial Enquiry",
    desc: "Solar energy systems for offices, businesses and commercial properties.",
    message: WHATSAPP_MESSAGES.commercial,
    color: "#0A1F44",
    bg: "rgba(10,31,68,0.08)",
  },
  {
    icon: <Battery size={28} />,
    title: "Inverter & Battery",
    desc: "Enquire about inverter systems and battery storage solutions.",
    message: WHATSAPP_MESSAGES.inverterBattery,
    color: "#F9A825",
    bg: "rgba(249,168,37,0.12)",
  },
  {
    icon: <Wrench size={28} />,
    title: "Maintenance & Support",
    desc: "Get assistance with existing solar system maintenance and servicing.",
    message: WHATSAPP_MESSAGES.maintenance,
    color: "#388E3C",
    bg: "rgba(56,142,60,0.1)",
  },
];

export default function QuoteSection() {
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <section
      id="contact"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: "white" }}
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 left-0 right-0 h-64 opacity-30"
          style={{
            background:
              "linear-gradient(to bottom, rgba(248,250,252,1), rgba(248,250,252,0))",
          }}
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
            Get a Quote
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4"
            style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
          >
            Your Energy Needs.{" "}
            <span style={{ color: "#2E7D32" }}>Your Solar Solution.</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg">
            Every property has different energy requirements. Contact ABCORP to discuss a solar
            solution that suits your needs and budget.
          </p>
        </motion.div>

        {/* Quote options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {quoteOptions.map((opt, i) => (
            <motion.div
              key={opt.title}
              className="rounded-2xl p-6 group"
              style={{
                background: "#F8FAFC",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 } as any}
              whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(0,0,0,0.1)" } as any}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                style={{ background: opt.bg, color: opt.color }}
              >
                {opt.icon}
              </div>
              <h3
                className="font-bold text-base mb-2"
                style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
              >
                {opt.title}
              </h3>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: "#64748B" }}>
                {opt.desc}
              </p>
              <motion.a
                href={buildWhatsAppUrl(opt.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-semibold text-sm text-white"
                style={{ background: opt.color }}
                whileHover={{ scale: 1.03 } as any}
                whileTap={{ scale: 0.97 } as any}
              >
                <MessageCircle size={16} />
                Get a Quote
              </motion.a>
            </motion.div>
          ))}
        </div>

        {/* General enquiry banner */}
        <motion.div
          className="rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: "linear-gradient(135deg, #F8FAFC, white)",
            border: "2px solid rgba(46,125,50,0.15)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 } as any}
        >
          <div>
            <h3
              className="font-bold text-xl mb-2"
              style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
            >
              Not sure where to start?
            </h3>
            <p className="text-sm" style={{ color: "#64748B" }}>
              Send us a general message on WhatsApp and our team will help you find the right
              solar solution for your property and energy needs.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.quotation)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white"
              style={{ background: "linear-gradient(135deg, #2E7D32, #4CAF50)" }}
              whileHover={{ scale: 1.03 } as any}
              whileTap={{ scale: 0.97 } as any}
            >
              <MessageCircle size={16} />
              Request a Quotation
            </motion.a>
            <a
              href="tel:07081145588"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-sm"
              style={{
                border: "2px solid #0A1F44",
                color: "#0A1F44",
              }}
            >
              Call 07081145588
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
