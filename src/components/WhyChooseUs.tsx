import { motion } from "framer-motion";
import { Zap, TrendingDown, Leaf, Shield, Award, HeadphonesIcon } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const reasons = [
  {
    icon: <Zap size={26} />,
    title: "Reliable Energy Solutions",
    desc: "ABCORP delivers dependable solar energy systems designed to work consistently under Nigeria's climate conditions, reducing your dependence on the national grid.",
    color: "#F9A825",
    bg: "rgba(249,168,37,0.1)",
  },
  {
    icon: <TrendingDown size={26} />,
    title: "Reduced Grid Dependence",
    desc: "Gain greater energy independence for your home or business. Solar energy helps reduce your reliance on grid electricity and can contribute to lower energy expenses over time.",
    color: "#2E7D32",
    bg: "rgba(46,125,50,0.1)",
  },
  {
    icon: <Leaf size={26} />,
    title: "Sustainable & Eco-Friendly",
    desc: "Solar energy is a clean, renewable energy source that contributes to a greener environment. Choosing solar helps reduce carbon emissions and supports sustainability.",
    color: "#388E3C",
    bg: "rgba(56,142,60,0.1)",
  },
  {
    icon: <Shield size={26} />,
    title: "Professional Installation",
    desc: "Our trained technicians handle every installation with care and precision. We ensure your solar system is properly set up and safely configured from day one.",
    color: "#0A1F44",
    bg: "rgba(10,31,68,0.08)",
  },
  {
    icon: <Award size={26} />,
    title: "Quality Products",
    desc: "ABCORP sources quality solar panels, inverters and battery systems. We focus on providing durable, dependable products to support long-term energy solutions.",
    color: "#1565C0",
    bg: "rgba(21,101,192,0.1)",
  },
  {
    icon: <HeadphonesIcon size={26} />,
    title: "Ongoing Support",
    desc: "Our commitment doesn't end at installation. ABCORP provides ongoing maintenance and technical support services to keep your solar system operating well.",
    color: "#6A1B9A",
    bg: "rgba(106,27,154,0.08)",
  },
];

export default function WhyChooseUs() {
  const { ref, isInView } = useScrollReveal(0.05);

  return (
    <section
      id="why-choose-us"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #071530 0%, #0A1F44 100%)" }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #F5C518 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #2E7D32 0%, transparent 70%)" }}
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
              background: "rgba(245,197,24,0.15)",
              color: "#F5C518",
              border: "1px solid rgba(245,197,24,0.3)",
            }}
          >
            Why ABCORP
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4 text-white"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Why Choose{" "}
            <span style={{ color: "#F5C518" }}>ABCORP Nigeria Ltd?</span>
          </h2>
          <p className="max-w-2xl mx-auto text-base md:text-lg" style={{ color: "rgba(255,255,255,0.65)" }}>
            We're dedicated to making solar energy accessible, reliable and beneficial for every
            Nigerian home and business.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              className="rounded-2xl p-6 group"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 } as any}
              whileHover={{
                background: "rgba(255,255,255,0.09)",
                borderColor: reason.color,
                y: -6,
              } as any}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                style={{ background: reason.bg, color: reason.color }}
              >
                {reason.icon}
              </div>
              <h3
                className="font-bold text-lg mb-3 text-white"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
