import { motion } from "framer-motion";
import { MessageCircle, Target, Eye, CheckCircle } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { useScrollReveal } from "../hooks/useScrollReveal";

const values = [
  "Reliable solar installations for homes and businesses",
  "Affordable energy solutions designed for Nigeria",
  "Professional, trained installation technicians",
  "Dedicated maintenance and ongoing technical support",
  "Sustainable, eco-friendly clean energy focus",
];

export default function About() {
  const { ref, isInView } = useScrollReveal(0.1);
  const { ref: imgRef, isInView: imgInView } = useScrollReveal(0.1);

  return (
    <section id="about" className="py-16 md:py-24" style={{ background: "white" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side */}
          <motion.div
            ref={imgRef}
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 } as any}
          >
            <div className="relative rounded-3xl overflow-hidden" style={{ boxShadow: "0 24px 64px rgba(10,31,68,0.15)" }}>
              <img
                src="/images/about-solar.jpg"
                alt="ABCORP Nigeria Ltd professional solar installation team"
                className="w-full h-[480px] object-cover"
                loading="lazy"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(10,31,68,0.4) 100%)" }}
              />
            </div>

            {/* Mission badge */}
            <motion.div
              className="absolute -bottom-6 -right-4 md:-right-8 p-5 rounded-2xl max-w-[200px]"
              style={{
                background: "linear-gradient(135deg, #0A1F44, #132952)",
                boxShadow: "0 16px 48px rgba(10,31,68,0.3)",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={imgInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.6 } as any}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: "rgba(245,197,24,0.15)" }}
              >
                <Target size={20} color="#F5C518" />
              </div>
              <p className="text-white font-bold text-sm leading-tight">
                Clean Energy for a Sustainable Nigeria
              </p>
            </motion.div>

            {/* Green accent bar */}
            <div
              className="absolute -top-4 -left-4 w-20 h-20 rounded-2xl"
              style={{ background: "linear-gradient(135deg, #2E7D32, #4CAF50)", opacity: 0.9 }}
            />
          </motion.div>

          {/* Content side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 } as any}
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-5"
              style={{
                background: "rgba(46,125,50,0.1)",
                color: "#2E7D32",
                border: "1px solid rgba(46,125,50,0.2)",
              }}
            >
              About ABCORP
            </span>

            <h2
              className="font-black text-3xl md:text-4xl mb-6 leading-tight"
              style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
            >
              Building a Brighter Future Through{" "}
              <span style={{ color: "#2E7D32" }}>Clean Energy.</span>
            </h2>

            <p className="text-base md:text-lg leading-relaxed mb-6" style={{ color: "#475569" }}>
              ABCORP Nigeria Ltd is a solar energy solutions company committed to delivering
              reliable, affordable and sustainable solar installations across Nigeria. We serve
              homeowners, businesses, commercial property owners and organisations seeking
              greater energy independence.
            </p>

            <p className="text-base leading-relaxed mb-8" style={{ color: "#64748B" }}>
              From solar panel installation and inverter systems to battery storage and ongoing
              technical support, ABCORP provides end-to-end solar energy services designed
              specifically for the Nigerian market.
            </p>

            {/* Mission and Vision */}
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              {[
                {
                  icon: <Target size={20} />,
                  title: "Our Mission",
                  text: "To make reliable, affordable solar energy accessible to every Nigerian home and business.",
                  color: "#2E7D32",
                },
                {
                  icon: <Eye size={20} />,
                  title: "Our Vision",
                  text: "A Nigeria powered by clean, sustainable energy — where every community thrives without dependence on the grid.",
                  color: "#0A1F44",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl"
                  style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: `${item.color}18`, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-sm mb-2" style={{ color: "#0A1F44" }}>
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Values list */}
            <div className="space-y-3 mb-8">
              {values.map((val) => (
                <div key={val} className="flex items-start gap-3">
                  <CheckCircle size={18} color="#2E7D32" className="mt-0.5 shrink-0" />
                  <span className="text-sm" style={{ color: "#475569" }}>{val}</span>
                </div>
              ))}
            </div>

            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white"
              style={{
                background: "linear-gradient(135deg, #2E7D32, #4CAF50)",
                boxShadow: "0 8px 24px rgba(46,125,50,0.35)",
              }}
              whileHover={{ scale: 1.03 } as any}
              whileTap={{ scale: 0.97 } as any}
            >
              <MessageCircle size={20} />
              Enquire on WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
