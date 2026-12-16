import { useEffect } from "react";
import { motion } from "framer-motion";
import AbcorpLogo from "./AbcorpLogo";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center select-none"
      style={{
        background: "linear-gradient(135deg, #071428 0%, #0B1F3E 50%, #0d2a12 100%)",
      }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } as any }}
    >
      {/* Geometric background grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${80 + i * 60}px`,
              height: `${80 + i * 60}px`,
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              border: i % 2 === 0
                ? "1px solid rgba(30,123,52,0.3)"
                : "1px solid rgba(245,197,24,0.15)",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.08, duration: 0.8, ease: "easeOut" } as any}
          />
        ))}
      </div>

      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(30,123,52,0.12) 0%, transparent 100%)",
        }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" } as any}
      />

      {/* Logo + Text block */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ opacity: 0, y: 40, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] } as any}
      >
        {/* Logo with glow */}
        <motion.div
          className="relative mb-8"
          animate={{ filter: ["drop-shadow(0 0 20px rgba(245,197,24,0.3))", "drop-shadow(0 0 40px rgba(245,197,24,0.6))", "drop-shadow(0 0 20px rgba(245,197,24,0.3))"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" } as any}
        >
          <AbcorpLogo size="xl" variant="icon" />
        </motion.div>

        {/* Company name */}
        <motion.div
          className="text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 } as any}
        >
          <h1
            className="font-black tracking-tight"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            ABCORP
            <span
              style={{
                background: "linear-gradient(135deg, #1E7B34, #3CC460)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {" "}NIGERIA LTD
            </span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-center italic mb-10"
          style={{
            color: "rgba(245,197,24,0.85)",
            fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
            letterSpacing: "0.04em",
            fontFamily: "Poppins, sans-serif",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.6 } as any}
        >
          ...Powering a Brighter Nigeria
        </motion.p>

        {/* Loading bar */}
        <motion.div
          className="relative w-56 h-0.5 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.1)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 } as any}
        >
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ background: "linear-gradient(90deg, #1E7B34, #F5C518)" }}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.9, duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] } as any}
          />
        </motion.div>
      </motion.div>

      {/* Bottom tagline */}
      <motion.p
        className="absolute bottom-10 caption"
        style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 } as any}
      >
        RELIABLE · AFFORDABLE · SUSTAINABLE
      </motion.p>
    </motion.div>
  );
}
