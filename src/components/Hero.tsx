import { motion } from "framer-motion";
import { ArrowDown, Zap, Sun, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const stats = [
  { label: "Solar Installation", sub: "Residential & Commercial", icon: <Sun size={18} /> },
  { label: "Inverter Systems", sub: "Reliable Power Backup", icon: <Zap size={18} /> },
  { label: "Energy Savings", sub: "Reduced Grid Dependence", icon: <TrendingUp size={18} /> },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
      style={{ background: "#071428" }}
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Solar energy installation in Nigeria"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        {/* Multi-layer overlay for editorial look */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(7,20,40,1) 0%, rgba(7,20,40,0.85) 35%, rgba(7,20,40,0.5) 65%, rgba(7,20,40,0.2) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(7,20,40,0.8) 0%, rgba(7,20,40,0.3) 60%, transparent 100%)",
          }}
        />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${4 + i * 2}px`,
              height: `${4 + i * 2}px`,
              left: `${10 + i * 15}%`,
              top: `${20 + i * 10}%`,
              background: i % 2 === 0 ? "#F5C518" : "#1E7B34",
              opacity: 0.4,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            } as any}
          />
        ))}
      </div>

      {/* Main content — bottom-anchored editorial layout */}
      <div className="relative z-10 container-xl pb-16 md:pb-20">
        <div className="max-w-4xl">
          {/* Label */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 } as any}
          >
            <span className="label-pill label-pill-white">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{ background: "#25D366" }}
              />
              Nigeria's Trusted Solar Energy Partner
            </span>
          </motion.div>

          {/* Headline — editorial scale */}
          <motion.h1
            className="display-xl text-white mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] } as any}
          >
            Powering
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #F5C518 0%, #FFDD60 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Your World
            </span>{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #1E7B34 0%, #3CC460 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              with
              <br />
              Smarter Solar.
            </span>
          </motion.h1>

          {/* Subline */}
          <motion.p
            className="body-lg mb-10 max-w-2xl"
            style={{ color: "rgba(255,255,255,0.72)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 } as any}
          >
            From homes to businesses — ABCORP Nigeria Ltd delivers reliable solar installations
            and sustainable energy solutions that give you greater energy independence.
          </motion.p>

          {/* CTA row */}
          <motion.div
            className="flex flex-wrap gap-4 mb-16"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 } as any}
          >
            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              whileHover={{ scale: 1.04 } as any}
              whileTap={{ scale: 0.96 } as any}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Get Started on WhatsApp
            </motion.a>

            <motion.div whileHover={{ scale: 1.03 } as any} whileTap={{ scale: 0.96 } as any}>
              <Link to="/services" className="btn btn-outline-white btn-lg">
                Explore Our Services
              </Link>
            </motion.div>
          </motion.div>

          {/* Horizontal divider */}
          <div className="divider-soft-white mb-8 opacity-30" />

          {/* Stats / service strip */}
          <motion.div
            className="flex flex-wrap gap-6 md:gap-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 } as any}
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-3 group">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(245,197,24,0.15)",
                    border: "1px solid rgba(245,197,24,0.25)",
                    color: "#F5C518",
                  }}
                >
                  {stat.icon}
                </div>
                <div>
                  <p
                    className="text-sm font-bold text-white leading-tight"
                  >
                    {stat.label}
                  </p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {stat.sub}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 right-8 hidden md:flex flex-col items-center gap-2 bounce-y"
        style={{ color: "rgba(255,255,255,0.4)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 } as any}
      >
        <span className="caption" style={{ writingMode: "vertical-rl", letterSpacing: "0.15em" }}>
          SCROLL
        </span>
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
}
