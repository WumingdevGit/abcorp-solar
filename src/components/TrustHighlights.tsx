import { motion } from "framer-motion";
import { Shield, DollarSign, Leaf, Wrench, HeadphonesIcon, Zap } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const highlights = [
  {
    icon: <Shield size={28} />,
    title: "Reliable Solar Solutions",
    desc: "Quality solar installations built to last, designed to perform reliably under Nigeria's climate conditions.",
    color: "#0A1F44",
    bg: "rgba(10,31,68,0.06)",
  },
  {
    icon: <DollarSign size={28} />,
    title: "Affordable Energy Options",
    desc: "Cost-effective solar solutions tailored to your budget, making clean energy accessible for homes and businesses.",
    color: "#2E7D32",
    bg: "rgba(46,125,50,0.07)",
  },
  {
    icon: <Leaf size={28} />,
    title: "Sustainable Power",
    desc: "Harnessing the sun's energy to provide clean, renewable power that supports a greener Nigeria.",
    color: "#388E3C",
    bg: "rgba(56,142,60,0.07)",
  },
  {
    icon: <Zap size={28} />,
    title: "Professional Installation",
    desc: "Expert technicians with hands-on experience delivering safe, properly configured solar energy systems.",
    color: "#F9A825",
    bg: "rgba(249,168,37,0.08)",
  },
  {
    icon: <HeadphonesIcon size={28} />,
    title: "Maintenance & Support",
    desc: "Dedicated after-installation support and maintenance services to keep your solar system performing well.",
    color: "#0A1F44",
    bg: "rgba(10,31,68,0.06)",
  },
  {
    icon: <Wrench size={28} />,
    title: "End-to-End Service",
    desc: "From consultation and design through to installation and ongoing technical support, ABCORP is with you every step.",
    color: "#2E7D32",
    bg: "rgba(46,125,50,0.07)",
  },
];

export default function TrustHighlights() {
  const { ref, isInView } = useScrollReveal(0.1);

  return (
    <section className="py-16 md:py-20" style={{ background: "#F8FAFC" }}>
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
            Why ABCORP
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4"
            style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
          >
            Reliable. Affordable. Sustainable.
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg">
            ABCORP Nigeria Ltd is committed to delivering solar energy solutions that make a real
            difference for homes and businesses across Nigeria.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              className="rounded-2xl p-6 group cursor-default"
              style={{
                background: "white",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 } as any}
              whileHover={{
                y: -6,
                boxShadow: "0 16px 48px rgba(0,0,0,0.1)",
                borderColor: item.color,
              } as any}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
                style={{ background: item.bg, color: item.color }}
              >
                {item.icon}
              </div>
              <h3
                className="font-bold text-lg mb-3"
                style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#64748B" }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
