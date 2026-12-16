import { motion } from "framer-motion";
import { Sun, Battery, Home, Building2, Wrench, CheckCircle, MessageCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import HomeFinalCTA from "../components/HomeFinalCTA";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const services = [
  {
    id: "solar-installation",
    icon: <Sun size={32} />,
    title: "Solar Installation",
    subtitle: "Professional Panel Setup",
    desc: "ABCORP delivers expert solar panel installation for homes and businesses across Nigeria. Our trained technicians ensure every installation is safe, efficient and built to last — from initial site assessment through to system commissioning.",
    features: [
      "Residential and commercial solar panel installation",
      "Full system design and setup",
      "Professional cable management",
      "Safety-compliant installation",
    ],
    image: "/images/gallery-1.jpg",
    color: "#F5C518",
    colorBg: "rgba(245,197,24,0.1)",
    message: WHATSAPP_MESSAGES.solarInstallation,
  },
  {
    id: "inverters-batteries",
    icon: <Battery size={32} />,
    title: "Inverters & Batteries",
    subtitle: "Reliable Power Backup",
    desc: "Quality inverter systems and battery storage solutions that keep your property powered when the grid is unavailable. We supply and install reliable inverter and battery systems tailored to your power requirements.",
    features: [
      "Inverter system supply and installation",
      "Battery storage system setup",
      "Hybrid solar-inverter integration",
      "Backup power configuration",
    ],
    image: "/images/inverter-battery.jpg",
    color: "#1E7B34",
    colorBg: "rgba(30,123,52,0.1)",
    message: WHATSAPP_MESSAGES.inverterBattery,
  },
  {
    id: "residential",
    icon: <Home size={32} />,
    title: "Residential Solar Solutions",
    subtitle: "Power Your Home",
    desc: "ABCORP designs and installs customised solar energy systems for Nigerian homes of all sizes. Whether you live in an apartment, terrace, bungalow or large estate — we provide solutions matched to your household energy needs.",
    features: [
      "Home energy assessment and system design",
      "Apartment and estate solar installations",
      "Household energy management",
      "Long-term energy independence",
    ],
    image: "/images/residential-solar.jpg",
    color: "#0B1F3E",
    colorBg: "rgba(11,31,62,0.07)",
    message: WHATSAPP_MESSAGES.residential,
  },
  {
    id: "commercial",
    icon: <Building2 size={32} />,
    title: "Commercial Solar Solutions",
    subtitle: "Energize Your Business",
    desc: "Scalable solar energy systems for offices, businesses, factories and commercial properties. ABCORP's commercial solar installations help reduce your business's dependence on grid electricity and can contribute to lower energy expenses over time.",
    features: [
      "Office and business solar installations",
      "Scalable commercial energy systems",
      "Factory and warehouse solar solutions",
      "Commercial energy independence",
    ],
    image: "/images/commercial-solar.jpg",
    color: "#1565C0",
    colorBg: "rgba(21,101,192,0.08)",
    message: WHATSAPP_MESSAGES.commercial,
  },
  {
    id: "maintenance",
    icon: <Wrench size={32} />,
    title: "Maintenance & Technical Support",
    subtitle: "Keep Your System Running",
    desc: "ABCORP provides comprehensive solar system maintenance, inspection and technical support services. Keeping your solar installation properly maintained helps ensure it continues to operate effectively over time.",
    features: [
      "Periodic solar system inspection",
      "Panel cleaning and servicing",
      "Performance checks and diagnostics",
      "Technical troubleshooting and repair",
    ],
    image: "/images/maintenance-solar.jpg",
    color: "#1E7B34",
    colorBg: "rgba(30,123,52,0.1)",
    message: WHATSAPP_MESSAGES.maintenance,
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Our Services"
        title="Complete Solar Energy"
        highlight="Services"
        subtitle="From installation to ongoing support — ABCORP delivers a full range of solar energy services for homes and businesses across Nigeria."
        image="/images/gallery-1.jpg"
      />

      {/* Services list */}
      <section className="section-pad section-white">
        <div className="container-xl space-y-16">
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8 } as any}
            >
              {/* Image — alternating sides */}
              <div className={`${i % 2 !== 0 ? "lg:order-2" : ""} relative`}>
                <div
                  className="rounded-3xl overflow-hidden"
                  style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.12)" }}
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-[400px] object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(11,31,62,0.3) 0%, transparent 60%)",
                    }}
                  />
                </div>
                {/* Service icon badge */}
                <div
                  className="absolute top-5 left-5 w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: svc.color, color: svc.color === "#F5C518" ? "#0B1F3E" : "white" }}
                >
                  {svc.icon}
                </div>
                {/* Number indicator */}
                <div
                  className="absolute -bottom-4 -right-4 w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg text-white"
                  style={{ background: "#0B1F3E", fontFamily: "Poppins, sans-serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>

              {/* Content */}
              <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                <span
                  className="caption mb-4 inline-block"
                  style={{ color: svc.color === "#F5C518" ? "#E6A800" : svc.color }}
                >
                  {svc.subtitle}
                </span>
                <h2 className="heading-lg mb-5" style={{ color: "#0B1F3E" }}>
                  {svc.title}
                </h2>
                <div className="accent-line mb-5" />
                <p className="body-lg mb-7" style={{ color: "#475569" }}>
                  {svc.desc}
                </p>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {svc.features.map((f) => (
                    <div key={f} className="flex items-start gap-3">
                      <CheckCircle size={17} color="#1E7B34" className="shrink-0 mt-0.5" />
                      <span className="body-sm" style={{ color: "#475569" }}>{f}</span>
                    </div>
                  ))}
                </div>

                <motion.a
                  href={buildWhatsAppUrl(svc.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  whileHover={{ scale: 1.03 } as any}
                  whileTap={{ scale: 0.97 } as any}
                >
                  <MessageCircle size={18} />
                  Enquire About This Service
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <HomeFinalCTA />
    </>
  );
}
