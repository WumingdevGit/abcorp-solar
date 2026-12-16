import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";

const galleryItems = [
  { src: "/images/hero-bg.jpg", label: "Residential Solar", tag: "Home" },
  { src: "/images/commercial-solar.jpg", label: "Commercial Installation", tag: "Commercial" },
  { src: "/images/gallery-1.jpg", label: "Rooftop Solar Array", tag: "Installation" },
  { src: "/images/inverter-battery.jpg", label: "Inverter System Setup", tag: "Inverter" },
];

export default function HomeGalleryTeaser() {
  const { ref, isInView } = useScrollReveal(0.08);

  return (
    <section className="section-pad section-soft">
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 } as any}
          >
            <span className="label-pill label-pill-navy mb-4">Our Work</span>
            <h2 className="display-md" style={{ color: "#0B1F3E" }}>
              Solar Projects &{" "}
              <span className="text-gradient-green">Installations</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 } as any}
          >
            <Link to="/projects" className="btn btn-outline-navy btn-sm">
              View All Projects <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>

        {/* Masonry-style gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Large featured image */}
          <motion.div
            className="col-span-2 row-span-2 relative group rounded-3xl overflow-hidden cursor-pointer"
            style={{ minHeight: 400, boxShadow: "0 16px 48px rgba(0,0,0,0.12)" }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7 } as any}
          >
            <img
              src={galleryItems[0].src}
              alt={galleryItems[0].label}
              className="img-cover img-zoom"
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
              style={{ background: "rgba(11,31,62,0.65)" }}
            />
            <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-4 group-hover:translate-y-0">
              <span
                className="tag text-white mb-2 inline-block"
                style={{ background: "#1E7B34" }}
              >
                {galleryItems[0].tag}
              </span>
              <p className="text-white font-bold text-lg">{galleryItems[0].label}</p>
            </div>
          </motion.div>

          {/* Smaller images */}
          {galleryItems.slice(1).map((item, i) => (
            <motion.div
              key={i}
              className="relative group rounded-2xl overflow-hidden cursor-pointer aspect-square"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 } as any}
            >
              <img
                src={item.src}
                alt={item.label}
                className="img-cover img-zoom"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(11,31,62,0.6)" }}
              />
              <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <span
                  className="tag text-xs text-white"
                  style={{ background: "#F5C518", color: "#0B1F3E" }}
                >
                  {item.tag}
                </span>
                <p className="text-white font-semibold text-sm mt-1">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <p className="text-xs text-center mt-6" style={{ color: "#94A3B8" }}>
          * Images are illustrative of the types of solar installations ABCORP delivers.
        </p>
      </div>
    </section>
  );
}
