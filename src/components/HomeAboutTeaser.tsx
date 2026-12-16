import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const points = [
  "Residential & commercial solar installations",
  "Quality inverter and battery storage systems",
  "Professional, trained installation technicians",
  "Dedicated maintenance and ongoing technical support",
  "Clean, sustainable energy solutions for Nigeria",
];

export default function HomeAboutTeaser() {
  const { ref, isInView } = useScrollReveal(0.1);

  return (
    <section className="section-pad section-white overflow-hidden">
      <div className="container-xl">
        <div className="editorial-grid-2">
          {/* Image side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 } as any}
            ref={ref}
          >
            {/* Main image */}
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ boxShadow: "0 32px 80px rgba(11,31,62,0.18)" }}
            >
              <img
                src="/images/about-team.jpg"
                alt="ABCORP Nigeria solar installation team"
                className="w-full h-[520px] object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,31,62,0.4) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Accent card — bottom right */}
            <motion.div
              className="absolute -bottom-6 -right-4 md:-right-8 glass-dark rounded-2xl px-6 py-5 max-w-[220px]"
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 } as any}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: "rgba(245,197,24,0.15)" }}
              >
                <CheckCircle size={20} color="#F5C518" />
              </div>
              <p className="text-white font-bold text-sm leading-snug">
                End-to-End Solar Energy Services
              </p>
              <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                From consultation to installation & support
              </p>
            </motion.div>

            {/* Top-left green accent block */}
            <div
              className="absolute -top-5 -left-5 w-20 h-20 rounded-2xl z-[-1]"
              style={{ background: "linear-gradient(135deg, #1E7B34, #3CC460)" }}
            />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 } as any}
          >
            <span className="label-pill label-pill-green mb-5">About ABCORP</span>

            <h2 className="display-md mb-6" style={{ color: "#0B1F3E" }}>
              Building a Brighter
              <br />
              Future Through{" "}
              <span className="text-gradient-green">Clean Energy.</span>
            </h2>

            <p className="body-lg mb-5" style={{ color: "#475569" }}>
              ABCORP Nigeria Ltd is a solar energy solutions company dedicated to delivering
              reliable, affordable and sustainable solar installations across Nigeria.
            </p>
            <p className="body-md mb-8" style={{ color: "#64748B" }}>
              We serve homeowners, businesses and organisations seeking greater energy
              independence — providing end-to-end solar services from consultation through
              to installation and ongoing support.
            </p>

            {/* Key points */}
            <div className="space-y-3 mb-10">
              {points.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="shrink-0 mt-0.5"
                    color="#1E7B34"
                  />
                  <span className="body-sm" style={{ color: "#475569" }}>
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <motion.a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                whileHover={{ scale: 1.03 } as any}
                whileTap={{ scale: 0.97 } as any}
              >
                <MessageCircle size={18} />
                Enquire on WhatsApp
              </motion.a>
              <Link to="/about" className="btn btn-outline-navy">
                Learn More <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
