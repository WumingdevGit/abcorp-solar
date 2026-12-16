import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const galleryImages = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Residential solar panel installation",
    label: "Residential Installation",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Commercial solar installation on warehouse",
    label: "Commercial Installation",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/hero-solar.jpg",
    alt: "Modern home solar installation",
    label: "Home Solar System",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/inverter-battery.jpg",
    alt: "Solar inverter and battery system installation",
    label: "Inverter & Battery Setup",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/commercial-solar.jpg",
    alt: "Office building commercial solar",
    label: "Office Solar Installation",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/residential-solar.jpg",
    alt: "Beautiful residential solar home",
    label: "Residential Solar Solution",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/maintenance-solar.jpg",
    alt: "Solar system maintenance work",
    label: "System Maintenance",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/about-solar.jpg",
    alt: "ABCORP solar installation team",
    label: "Professional Installation",
    span: "col-span-1 row-span-1",
  },
];

export default function ProjectGallery() {
  const { ref, isInView } = useScrollReveal(0.05);
  const [lightbox, setLightbox] = useState<null | typeof galleryImages[0]>(null);

  return (
    <section className="py-16 md:py-24" style={{ background: "#F8FAFC" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              background: "rgba(10,31,68,0.08)",
              color: "#0A1F44",
              border: "1px solid rgba(10,31,68,0.15)",
            }}
          >
            Our Work
          </span>
          <h2
            className="font-black text-3xl md:text-4xl mb-4"
            style={{ color: "#0A1F44", fontFamily: "Poppins, sans-serif" }}
          >
            Solar Installations &{" "}
            <span style={{ color: "#2E7D32" }}>Projects</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Showcasing the range of solar energy solutions ABCORP delivers — from residential
            rooftop systems to commercial solar installations.
          </p>
          <p className="text-xs mt-3" style={{ color: "#94A3B8" }}>
            * Images are illustrative of the types of solar installations ABCORP delivers.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className="relative group cursor-pointer rounded-2xl overflow-hidden aspect-square"
              style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 } as any}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2"
                style={{ background: "rgba(10,31,68,0.75)" }}
              >
                <ZoomIn size={28} color="white" />
                <span className="text-white text-xs font-semibold text-center px-3">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.9)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 } as any}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full max-h-[80vh] object-contain rounded-2xl"
              />
              <p className="text-white/80 text-sm text-center mt-4">{lightbox.label}</p>
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center text-white"
                style={{ background: "#0A1F44", border: "2px solid rgba(255,255,255,0.2)" }}
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
