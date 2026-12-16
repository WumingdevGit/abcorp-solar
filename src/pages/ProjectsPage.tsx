import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, MessageCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import HomeFinalCTA from "../components/HomeFinalCTA";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const gallery = [
  { src: "/images/hero-bg.jpg", label: "Residential Estate Solar", cat: "Residential" },
  { src: "/images/commercial-solar.jpg", label: "Commercial Rooftop Solar", cat: "Commercial" },
  { src: "/images/gallery-1.jpg", label: "Home Solar Panel Array", cat: "Residential" },
  { src: "/images/inverter-battery.jpg", label: "Inverter & Battery Installation", cat: "Inverter" },
  { src: "/images/residential-solar.jpg", label: "Residential Solar System", cat: "Residential" },
  { src: "/images/gallery-2.jpg", label: "Warehouse Solar Installation", cat: "Commercial" },
  { src: "/images/maintenance-solar.jpg", label: "Solar System Maintenance", cat: "Maintenance" },
  { src: "/images/about-team.jpg", label: "Professional Installation Team", cat: "Installation" },
  { src: "/images/hero-solar.jpg", label: "Modern Home Solar", cat: "Residential" },
];

const cats = ["All", "Residential", "Commercial", "Inverter", "Maintenance", "Installation"];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<null | typeof gallery[0]>(null);

  const filtered = active === "All" ? gallery : gallery.filter((g) => g.cat === active);

  return (
    <>
      <PageHero
        label="Our Projects"
        title="Solar Installations &"
        highlight="Projects"
        subtitle="Showcasing the range of solar energy solutions ABCORP delivers — from residential rooftop systems to commercial solar installations across Nigeria."
        image="/images/gallery-2.jpg"
      />

      <section className="section-pad section-white">
        <div className="container-xl">
          {/* Filter tabs */}
          <motion.div
            className="flex flex-wrap gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 } as any}
          >
            {cats.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                style={
                  active === cat
                    ? { background: "#0B1F3E", color: "white" }
                    : { background: "#F1F5F9", color: "#64748B" }
                }
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Gallery grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            layout
          >
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.src + item.label}
                  className="relative group rounded-2xl overflow-hidden aspect-square cursor-pointer"
                  style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.04 } as any}
                  onClick={() => setLightbox(item)}
                  layout
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="img-cover img-zoom"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2"
                    style={{ background: "rgba(11,31,62,0.75)" }}
                  >
                    <ZoomIn size={26} color="white" />
                    <p className="text-white text-xs font-semibold text-center px-3">
                      {item.label}
                    </p>
                  </div>
                  {/* Category tag */}
                  <span
                    className="absolute top-3 left-3 tag text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "#1E7B34" }}
                  >
                    {item.cat}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Disclaimer */}
          <p className="text-xs text-center mt-8" style={{ color: "#94A3B8" }}>
            * Images are illustrative of the types of solar installations ABCORP delivers.
            Contact us to discuss your specific requirements.
          </p>

          {/* CTA */}
          <motion.div
            className="text-center mt-14 p-10 rounded-3xl"
            style={{ background: "linear-gradient(135deg, #F7F8FA, white)", border: "1px solid #E2E8F0" }}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 } as any}
          >
            <h3 className="heading-lg mb-4" style={{ color: "#0B1F3E" }}>
              Ready to Start Your Solar Project?
            </h3>
            <p className="body-md mb-7 max-w-xl mx-auto" style={{ color: "#64748B" }}>
              Contact ABCORP Nigeria Ltd to discuss your solar installation requirements.
              We'll help you find the right solution for your property.
            </p>
            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
              whileHover={{ scale: 1.04 } as any}
              whileTap={{ scale: 0.96 } as any}
            >
              <MessageCircle size={20} />
              Discuss Your Project on WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[500] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.92)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 } as any}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.label}
                className="w-full max-h-[80vh] object-contain rounded-2xl"
              />
              <p className="text-white/70 text-sm text-center mt-4">{lightbox.label}</p>
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-5 -right-5 w-11 h-11 rounded-full flex items-center justify-center text-white"
                style={{ background: "#0B1F3E", border: "2px solid rgba(255,255,255,0.15)" }}
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <HomeFinalCTA />
    </>
  );
}
