import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { useScrollReveal } from "../hooks/useScrollReveal";

const solutions = [
  {
    title: "Solar Panels",
    desc: "High-efficiency solar panels that capture Nigeria's abundant sunlight and convert it into clean, usable electricity for your property.",
    image: "/images/gallery-1.jpg",
    tag: "Energy Generation",
    tagColor: "#F9A825",
    message: WHATSAPP_MESSAGES.solarInstallation,
  },
  {
    title: "Inverter Systems",
    desc: "Smart inverter systems that convert solar power for use in your home or business, ensuring seamless power management and reliable energy supply.",
    image: "/images/inverter-battery.jpg",
    tag: "Power Management",
    tagColor: "#2E7D32",
    message: WHATSAPP_MESSAGES.inverterBattery,
  },
  {
    title: "Battery Storage",
    desc: "Advanced battery storage solutions that store excess solar energy, keeping your lights and appliances running even after the sun goes down.",
    image: "/images/inverter-battery.jpg",
    tag: "Energy Storage",
    tagColor: "#0A1F44",
    message: WHATSAPP_MESSAGES.inverterBattery,
  },
  {
    title: "Residential Installations",
    desc: "Complete solar energy systems designed specifically for Nigerian homes — from small apartments to large residences. Customized to match your household's energy needs.",
    image: "/images/residential-solar.jpg",
    tag: "Home Solar",
    tagColor: "#388E3C",
    message: WHATSAPP_MESSAGES.residential,
  },
  {
    title: "Commercial Installations",
    desc: "Scalable solar energy solutions for offices, businesses, factories and commercial properties. Reduce energy costs and achieve greater independence from the grid.",
    image: "/images/commercial-solar.jpg",
    tag: "Business Solar",
    tagColor: "#1565C0",
    message: WHATSAPP_MESSAGES.commercial,
  },
];

export default function Solutions() {
  const { ref, isInView } = useScrollReveal(0.05);

  return (
    <section id="solutions" className="py-16 md:py-24" style={{ background: "white" }}>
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
            Our Solutions
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4"
            style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
          >
            Solar Solutions for Every{" "}
            <span style={{ color: "#2E7D32" }}>Need</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg">
            ABCORP offers a range of solar energy products and solutions to suit different
            requirements and budgets. Contact us to discuss the right solution for you.
          </p>
        </motion.div>

        {/* Featured solution (large) */}
        <motion.div
          className="mb-6 rounded-3xl overflow-hidden relative group"
          style={{
            background: "linear-gradient(135deg, #071530, #0A1F44)",
            minHeight: 320,
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 } as any}
        >
          <img
            src="/images/hero-solar.jpg"
            alt="Solar energy solutions by ABCORP Nigeria"
            className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500"
            loading="lazy"
          />
          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white max-w-2xl">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4"
                style={{ background: "rgba(245,197,24,0.2)", color: "#F5C518", border: "1px solid rgba(245,197,24,0.3)" }}
              >
                Complete Solar Systems
              </span>
              <h3 className="font-black text-2xl md:text-3xl mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
                End-to-End Solar Energy Solutions
              </h3>
              <p className="text-white/70 text-base leading-relaxed">
                ABCORP designs and installs complete solar energy systems — from panels and
                inverters to battery storage and ongoing support. Contact us to discuss a
                solution tailored to your specific energy requirements.
              </p>
            </div>
            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm"
              style={{ background: "#F5C518", color: "#0A1F44" }}
              whileHover={{ scale: 1.05 } as any}
              whileTap={{ scale: 0.97 } as any}
            >
              <MessageCircle size={18} />
              Get a Free Consultation
            </motion.a>
          </div>
        </motion.div>

        {/* Solutions grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.title}
              className="rounded-2xl overflow-hidden group"
              style={{
                background: "white",
                border: "1px solid rgba(0,0,0,0.07)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 } as any}
              whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(0,0,0,0.1)" } as any}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={sol.image}
                  alt={sol.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.4) 100%)" }}
                />
                <span
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: sol.tagColor, color: "white" }}
                >
                  {sol.tag}
                </span>
              </div>
              <div className="p-6">
                <h3
                  className="font-bold text-lg mb-3"
                  style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
                >
                  {sol.title}
                </h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "#64748B" }}>
                  {sol.desc}
                </p>
                <a
                  href={buildWhatsAppUrl(sol.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all group/link"
                  style={{ color: sol.tagColor }}
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
