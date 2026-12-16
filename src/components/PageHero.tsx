import { motion } from "framer-motion";

interface PageHeroProps {
  label: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  image?: string;
}

export default function PageHero({ label, title, highlight, subtitle, image }: PageHeroProps) {
  return (
    <section
      className="relative flex items-end overflow-hidden"
      style={{
        minHeight: "clamp(300px, 40vw, 480px)",
        paddingTop: "clamp(80px, 10vw, 120px)",
        paddingBottom: "clamp(3rem, 5vw, 5rem)",
        background: "linear-gradient(135deg, #071428 0%, #0B1F3E 100%)",
      }}
    >
      {/* Background */}
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-20"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, rgba(7,20,40,0.95) 0%, rgba(7,20,40,0.6) 100%)",
            }}
          />
        </div>
      )}

      {/* Pattern dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${100 + i * 80}px`,
              height: `${100 + i * 80}px`,
              right: `${i * 8}%`,
              top: "50%",
              transform: "translateY(-50%)",
              border: "1px solid rgba(245,197,24,0.3)",
            }}
          />
        ))}
      </div>

      <div className="container-xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } as any}
        >
          <span className="label-pill label-pill-yellow mb-5">{label}</span>
          <h1 className="display-lg text-white mb-4">
            {title}
            {highlight && (
              <>
                {" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #1E7B34, #3CC460)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {highlight}
                </span>
              </>
            )}
          </h1>
          {subtitle && (
            <p className="body-lg max-w-2xl" style={{ color: "rgba(255,255,255,0.65)" }}>
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
