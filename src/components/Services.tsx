import { motion } from "framer-motion";
import { Sun, Battery, Home, Building2, Wrench, MessageCircle, CheckCircle } from "lucide-react";
import type { ReactElement } from "react";
import { services } from "../data/services";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { useScrollReveal } from "../hooks/useScrollReveal";

const iconMap: Record<string, ReactElement> = {
  Sun: <Sun size={28} />,
  Battery: <Battery size={28} />,
  Home: <Home size={28} />,
  Building2: <Building2 size={28} />,
  Wrench: <Wrench size={28} />,
};

const cardColors = [
  { accent: "#F9A825", bg: "rgba(249,168,37,0.1)" },
  { accent: "#2E7D32", bg: "rgba(46,125,50,0.1)" },
  { accent: "#0A1F44", bg: "rgba(10,31,68,0.08)" },
  { accent: "#388E3C", bg: "rgba(56,142,60,0.1)" },
  { accent: "#1565C0", bg: "rgba(21,101,192,0.1)" },
];

export default function Services() {
  const { ref, isInView } = useScrollReveal(0.05);

  return (
    <section id="services" className="py-16 md:py-24" style={{ background: "#F8FAFC" }}>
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
              background: "rgba(10,31,68,0.08)",
              color: "#0A1F44",
              border: "1px solid rgba(10,31,68,0.15)",
            }}
          >
            Our Services
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4"
            style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
          >
            Complete Solar Energy{" "}
            <span style={{ color: "#2E7D32" }}>Solutions</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg">
            From installation to ongoing support, ABCORP delivers a complete range of solar
            energy services for homes and businesses across Nigeria.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const color = cardColors[i % cardColors.length];
            return (
              <motion.div
                key={service.id}
                className="rounded-2xl overflow-hidden group"
                style={{
                  background: "white",
                  border: "1px solid rgba(0,0,0,0.06)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 } as any}
                whileHover={{ y: -8, boxShadow: "0 24px 56px rgba(0,0,0,0.12)" } as any}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.5) 100%)",
                    }}
                  />
                  {/* Icon badge */}
                  <div
                    className="absolute bottom-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: color.accent, color: "white" }}
                  >
                    {iconMap[service.icon]}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: color.accent }}>
                    {service.subtitle}
                  </p>
                  <h3
                    className="font-bold text-xl mb-3"
                    style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#64748B" }}>
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {service.features.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <CheckCircle size={14} style={{ color: color.accent }} className="shrink-0" />
                        <span className="text-xs" style={{ color: "#475569" }}>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-semibold text-sm text-white transition-all"
                    style={{ background: color.accent }}
                    whileHover={{ scale: 1.02 } as any}
                    whileTap={{ scale: 0.97 } as any}
                  >
                    <MessageCircle size={16} />
                    Enquire on WhatsApp
                  </motion.a>
                </div>
              </motion.div>
            );
          })}

          {/* CTA card */}
          <motion.div
            className="rounded-2xl p-8 flex flex-col items-center justify-center text-center"
            style={{
              background: "linear-gradient(135deg, #0A1F44, #132952)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 } as any}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: "rgba(245,197,24,0.15)" }}
            >
              <Sun size={32} color="#F5C518" />
            </div>
            <h3 className="font-bold text-xl text-white mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
              Not Sure What You Need?
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Contact ABCORP for a free consultation. We'll help you find the right solar
              solution for your home or business.
            </p>
            <motion.a
              href="https://wa.me/2347081154588?text=Hello%20ABCORP%20Nigeria%20Ltd.%20I%20would%20like%20a%20free%20consultation%20to%20discuss%20my%20solar%20energy%20needs."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm"
              style={{ background: "#F5C518", color: "#0A1F44" }}
              whileHover={{ scale: 1.04 } as any}
              whileTap={{ scale: 0.97 } as any}
            >
              <MessageCircle size={16} />
              Get Free Consultation
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
