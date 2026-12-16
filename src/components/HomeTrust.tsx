import { motion } from "framer-motion";
import { Shield, Leaf, DollarSign, Zap, Wrench, Award } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const pillars = [
  { icon: <Shield size={22} />, label: "Reliable Solutions", color: "#F5C518" },
  { icon: <DollarSign size={22} />, label: "Affordable Options", color: "#1E7B34" },
  { icon: <Leaf size={22} />, label: "Sustainable Energy", color: "#3CC460" },
  { icon: <Zap size={22} />, label: "Expert Installation", color: "#F5C518" },
  { icon: <Wrench size={22} />, label: "Ongoing Support", color: "#1E7B34" },
  { icon: <Award size={22} />, label: "Quality Products", color: "#0B1F3E" },
];

export default function HomeTrust() {
  const { ref, isInView } = useScrollReveal(0.1);

  return (
    <section
      className="section-pad-sm"
      style={{ background: "#0B1F3E" }}
    >
      <div className="container-xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left text */}
          <motion.div
            ref={ref}
            className="max-w-sm"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 } as any}
          >
            <span className="label-pill label-pill-yellow mb-5">Our Promise</span>
            <h2 className="heading-lg text-white mb-4">
              Reliable.{" "}
              <span style={{ color: "#F5C518" }}>Affordable.</span>
              <br />
              Sustainable.
            </h2>
            <p className="body-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
              ABCORP Nigeria Ltd is built on a foundation of professional service, quality
              installations and genuine commitment to our customers' energy independence.
            </p>
          </motion.div>

          {/* Divider */}
          <div
            className="hidden lg:block w-px self-stretch opacity-15"
            style={{ background: "white" }}
          />

          {/* Right pillar grid */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                className="flex items-center gap-3 p-4 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 } as any}
                whileHover={{ background: "rgba(255,255,255,0.09)", borderColor: p.color + "50" } as any}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: p.color + "20", color: p.color }}
                >
                  {p.icon}
                </div>
                <span className="text-sm font-semibold text-white leading-tight">{p.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
