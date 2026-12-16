import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import HomeFinalCTA from "../components/HomeFinalCTA";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const solutions = [
  {
    title: "Solar Panels",
    tag: "Energy Generation",
    tagColor: "#F5C518",
    desc: "High-efficiency solar panels that capture Nigeria's abundant sunlight and convert it into clean, usable electricity. Suitable for rooftops, ground mounts and commercial installations.",
    note: "Contact ABCORP to discuss suitable panel options for your property.",
    image: "/images/gallery-1.jpg",
    message: WHATSAPP_MESSAGES.solarInstallation,
  },
  {
    title: "Inverter Systems",
    tag: "Power Management",
    tagColor: "#1E7B34",
    desc: "Smart inverter systems that convert solar energy for use in your home or business. Inverters are the heart of your solar system — managing the conversion of DC solar power to AC electricity.",
    note: "ABCORP can advise on the right inverter system for your requirements.",
    image: "/images/inverter-battery.jpg",
    message: WHATSAPP_MESSAGES.inverterBattery,
  },
  {
    title: "Battery Storage",
    tag: "Energy Storage",
    tagColor: "#0B1F3E",
    desc: "Battery storage systems that store excess solar energy generated during the day, allowing you to use it at night or during outages. Achieve greater energy independence with the right battery solution.",
    note: "Contact us to discuss suitable battery capacity for your energy needs.",
    image: "/images/inverter-battery.jpg",
    message: WHATSAPP_MESSAGES.inverterBattery,
  },
  {
    title: "Residential Solar Systems",
    tag: "Home Solar",
    tagColor: "#388E3C",
    desc: "Complete, end-to-end solar energy systems for Nigerian homes. From small apartments to large estates, ABCORP designs and installs residential solar solutions matched to your household's energy requirements.",
    note: "Every home is different — speak with us about a customised system.",
    image: "/images/residential-solar.jpg",
    message: WHATSAPP_MESSAGES.residential,
  },
  {
    title: "Commercial Solar Systems",
    tag: "Business Solar",
    tagColor: "#1565C0",
    desc: "Scalable solar energy solutions for businesses, offices, factories and commercial properties. ABCORP's commercial installations help reduce dependence on grid electricity and can contribute to lower energy costs over time.",
    note: "Get in touch to discuss your business energy requirements.",
    image: "/images/commercial-solar.jpg",
    message: WHATSAPP_MESSAGES.commercial,
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Our Solutions"
        title="Solar Solutions for"
        highlight="Every Need"
        subtitle="ABCORP offers a range of solar energy products and solutions designed for different requirements and budgets. Contact us to discuss the right solution for you."
        image="/images/hero-bg.jpg"
      />

      {/* Solutions grid */}
      <section className="section-pad section-white">
        <div className="container-xl">
          {/* Featured CTA banner */}
          <motion.div
            className="relative rounded-3xl overflow-hidden mb-12 p-8 md:p-12"
            style={{ background: "linear-gradient(135deg, #071428, #0B1F3E)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 } as any}
          >
            <div
              className="absolute inset-0 opacity-15 bg-cover bg-center"
              style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
            />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-white">
                <span className="label-pill label-pill-yellow mb-4">Complete Systems</span>
                <h2 className="display-md text-white mb-4">
                  End-to-End Solar Energy Solutions
                </h2>
                <p className="body-lg max-w-2xl" style={{ color: "rgba(255,255,255,0.7)" }}>
                  ABCORP designs and installs complete solar energy systems — from panels and
                  inverters to battery storage and ongoing support.
                </p>
              </div>
              <motion.a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-yellow btn-lg shrink-0"
                whileHover={{ scale: 1.04 } as any}
                whileTap={{ scale: 0.96 } as any}
              >
                <MessageCircle size={20} />
                Get a Free Consultation
              </motion.a>
            </div>
          </motion.div>

          {/* Solutions list */}
          <div className="space-y-8">
            {solutions.map((sol, i) => (
              <motion.div
                key={sol.title}
                className="card-premium grid md:grid-cols-5 overflow-hidden"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.7, delay: i * 0.05 } as any}
              >
                {/* Image */}
                <div
                  className={`md:col-span-2 relative overflow-hidden min-h-[220px] ${i % 2 !== 0 ? "md:order-2" : ""}`}
                >
                  <img
                    src={sol.image}
                    alt={sol.title}
                    className="img-cover img-zoom"
                  />
                  <div className="absolute inset-0" style={{ background: "rgba(11,31,62,0.2)" }} />
                  <span
                    className="tag absolute top-5 left-5 text-white"
                    style={{ background: sol.tagColor, color: sol.tagColor === "#F5C518" ? "#0B1F3E" : "white" }}
                  >
                    {sol.tag}
                  </span>
                </div>

                {/* Content */}
                <div className={`md:col-span-3 p-8 md:p-10 flex flex-col justify-center ${i % 2 !== 0 ? "md:order-1" : ""}`}>
                  <h3 className="heading-lg mb-3" style={{ color: "#0B1F3E" }}>
                    {sol.title}
                  </h3>
                  <div className="accent-line mb-5" />
                  <p className="body-lg mb-4" style={{ color: "#475569" }}>
                    {sol.desc}
                  </p>
                  <p className="body-sm italic mb-7" style={{ color: "#94A3B8" }}>
                    {sol.note}
                  </p>
                  <div>
                    <motion.a
                      href={buildWhatsAppUrl(sol.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      whileHover={{ scale: 1.03 } as any}
                      whileTap={{ scale: 0.97 } as any}
                    >
                      <MessageCircle size={17} />
                      Enquire on WhatsApp
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <HomeFinalCTA />
    </>
  );
}
