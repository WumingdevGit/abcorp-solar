import { motion } from "framer-motion";
import { MessageCircle, Phone, Home, Building2, Battery, Wrench } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const options = [
  { icon: <Home size={20} />, label: "Residential", msg: WHATSAPP_MESSAGES.residential, color: "#1E7B34" },
  { icon: <Building2 size={20} />, label: "Commercial", msg: WHATSAPP_MESSAGES.commercial, color: "#0B1F3E" },
  { icon: <Battery size={20} />, label: "Inverter & Battery", msg: WHATSAPP_MESSAGES.inverterBattery, color: "#F5C518" },
  { icon: <Wrench size={20} />, label: "Maintenance", msg: WHATSAPP_MESSAGES.maintenance, color: "#1E7B34" },
];

export default function HomeQuoteCTA() {
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ background: "#F7F8FA" }}
    >
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 } as any}
          >
            <span className="label-pill label-pill-green mb-5">Get a Quote</span>
            <h2 className="display-md mb-5" style={{ color: "#0B1F3E" }}>
              Your Energy Needs.
              <br />
              <span className="text-gradient-green">Your Solar Solution.</span>
            </h2>
            <p className="body-lg mb-8" style={{ color: "#475569" }}>
              Every property has different energy requirements. Contact ABCORP to discuss
              a solar solution that suits your needs and budget.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.quotation)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
                whileHover={{ scale: 1.03 } as any}
                whileTap={{ scale: 0.96 } as any}
              >
                <MessageCircle size={20} />
                Request a Quotation
              </motion.a>
              <a href="tel:07081145588" className="btn btn-outline-navy btn-lg">
                <Phone size={18} />
                Call Us
              </a>
            </div>
          </motion.div>

          {/* Right option cards */}
          <div className="grid grid-cols-2 gap-4">
            {options.map((opt, i) => (
              <motion.a
                key={opt.label}
                href={buildWhatsAppUrl(opt.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="card-premium p-6 flex flex-col items-start gap-4 group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.09 } as any}
                whileHover={{ y: -8 } as any}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110"
                  style={{ background: opt.color + "14", color: opt.color === "#F5C518" ? "#E6A800" : opt.color }}
                >
                  {opt.icon}
                </div>
                <div>
                  <p
                    className="font-bold text-sm mb-1"
                    style={{ color: "#0B1F3E", fontFamily: "Poppins, sans-serif" }}
                  >
                    {opt.label}
                  </p>
                  <p className="text-xs" style={{ color: "#94A3B8" }}>
                    Get a WhatsApp quote
                  </p>
                </div>
                <div
                  className="mt-auto w-full h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: opt.color }}
                />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
