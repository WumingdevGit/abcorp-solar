import { motion } from "framer-motion";
import { Sun, Battery, Home, Building2, Wrench, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const services = [
  {
    id: "solar-installation",
    icon: <Sun size={26} />,
    title: "Solar Installation",
    desc: "Expert solar panel installation for homes and businesses. Our certified team delivers safe, efficient and durable solar systems.",
    color: "#F5C518",
    colorBg: "rgba(245,197,24,0.1)",
    image: "/images/gallery-1.jpg",
    message: WHATSAPP_MESSAGES.solarInstallation,
  },
  {
    id: "inverters-batteries",
    icon: <Battery size={26} />,
    title: "Inverters & Batteries",
    desc: "Quality inverter systems and battery storage solutions that keep your property powered when the grid is down.",
    color: "#1E7B34",
    colorBg: "rgba(30,123,52,0.1)",
    image: "/images/inverter-battery.jpg",
    message: WHATSAPP_MESSAGES.inverterBattery,
  },
  {
    id: "residential",
    icon: <Home size={26} />,
    title: "Residential Solar",
    desc: "Custom-designed solar solutions for Nigerian homes of all sizes — from apartments to large estates.",
    color: "#0B1F3E",
    colorBg: "rgba(11,31,62,0.07)",
    image: "/images/residential-solar.jpg",
    message: WHATSAPP_MESSAGES.residential,
  },
  {
    id: "commercial",
    icon: <Building2 size={26} />,
    title: "Commercial Solar",
    desc: "Scalable solar systems for offices, businesses and commercial properties. Reduce your dependence on grid electricity.",
    color: "#1a56a0",
    colorBg: "rgba(26,86,160,0.08)",
    image: "/images/commercial-solar.jpg",
    message: WHATSAPP_MESSAGES.commercial,
  },
  {
    id: "maintenance",
    icon: <Wrench size={26} />,
    title: "Maintenance & Support",
    desc: "Professional solar system maintenance, inspection and technical support to keep your installation performing at its best.",
    color: "#1E7B34",
    colorBg: "rgba(30,123,52,0.1)",
    image: "/images/maintenance-solar.jpg",
    message: WHATSAPP_MESSAGES.maintenance,
  },
];

export default function HomeServices() {
  const { ref, isInView } = useScrollReveal(0.06);

  return (
    <section className="section-pad section-soft">
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 } as any}
          >
            <span className="label-pill label-pill-green mb-4">Our Services</span>
            <h2 className="display-md" style={{ color: "#0B1F3E" }}>
              Complete Solar
              <br />
              <span className="text-gradient-green">Energy Services</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 } as any}
            className="shrink-0"
          >
            <Link to="/services" className="btn btn-outline-navy btn-sm">
              View All Services <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        {/* Services layout: 2-col left large + 3-col right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Featured (large) card */}
          <motion.div
            className="lg:col-span-2 card-premium group cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 } as any}
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src={services[0].image}
                alt={services[0].title}
                className="img-cover img-zoom"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 40%, rgba(11,31,62,0.85) 100%)",
                }}
              />
              <div
                className="absolute top-5 left-5 w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: services[0].color, color: "#0B1F3E" }}
              >
                {services[0].icon}
              </div>
            </div>
            <div className="p-7">
              <h3 className="heading-lg mb-3" style={{ color: "#0B1F3E" }}>
                {services[0].title}
              </h3>
              <p className="body-sm mb-5" style={{ color: "#64748B" }}>
                {services[0].desc}
              </p>
              <a
                href={buildWhatsAppUrl(services[0].message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Enquire Now <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>

          {/* Grid of 4 smaller cards */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {services.slice(1).map((svc, i) => (
              <motion.div
                key={svc.id}
                className="card-premium group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.08 } as any}
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="img-cover img-zoom"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.5) 100%)",
                    }}
                  />
                  <div
                    className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: svc.colorBg, color: svc.color, border: `1px solid ${svc.color}30` }}
                  >
                    {svc.icon}
                  </div>
                </div>
                <div className="p-5">
                  <h3
                    className="font-bold text-base mb-2"
                    style={{ color: "#0B1F3E", fontFamily: "Poppins, sans-serif" }}
                  >
                    {svc.title}
                  </h3>
                  <p className="body-sm mb-4" style={{ color: "#64748B", fontSize: "0.82rem" }}>
                    {svc.desc}
                  </p>
                  <a
                    href={buildWhatsAppUrl(svc.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold transition-colors group/link"
                    style={{ color: svc.color === "#F5C518" ? "#1E7B34" : svc.color }}
                  >
                    Enquire <ArrowRight size={13} className="transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
