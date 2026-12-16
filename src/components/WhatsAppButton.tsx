import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const WAIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const quickOptions = [
  { label: "General Enquiry", msg: WHATSAPP_MESSAGES.general, emoji: "👋" },
  { label: "Solar Installation", msg: WHATSAPP_MESSAGES.solarInstallation, emoji: "☀️" },
  { label: "Residential Solar", msg: WHATSAPP_MESSAGES.residential, emoji: "🏠" },
  { label: "Commercial Solar", msg: WHATSAPP_MESSAGES.commercial, emoji: "🏢" },
  { label: "Inverters & Batteries", msg: WHATSAPP_MESSAGES.inverterBattery, emoji: "🔋" },
  { label: "Maintenance Support", msg: WHATSAPP_MESSAGES.maintenance, emoji: "🔧" },
];

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-5 z-[300] flex flex-col items-end gap-3">
      {/* Popup panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="rounded-2xl overflow-hidden shadow-2xl w-72"
            style={{
              background: "white",
              boxShadow: "0 24px 80px rgba(0,0,0,0.22)",
              border: "1px solid rgba(0,0,0,0.07)",
            }}
            initial={{ opacity: 0, scale: 0.8, y: 24, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 24 }}
            transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] } as any}
          >
            {/* Header */}
            <div
              className="px-5 py-4 flex items-center gap-3"
              style={{ background: "#075E54" }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.15)" }}
              >
                <WAIcon />
              </div>
              <div className="flex-1">
                <p className="font-bold text-white text-sm">ABCORP Nigeria Ltd</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  <span className="text-xs text-white/70">Typically replies quickly</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                style={{ color: "rgba(255,255,255,0.7)", background: "rgba(255,255,255,0.1)" }}
              >
                <X size={15} />
              </button>
            </div>

            {/* Greeting bubble */}
            <div className="px-5 py-4" style={{ background: "#ECE5DD" }}>
              <div
                className="inline-block px-4 py-3 rounded-2xl rounded-tl-sm text-sm"
                style={{
                  background: "white",
                  color: "#1a1a1a",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                  maxWidth: "80%",
                }}
              >
                👋 Hello! How can ABCORP Nigeria Ltd help you today?
              </div>
            </div>

            {/* Quick options */}
            <div className="p-4 space-y-2">
              <p className="caption text-xs mb-3" style={{ color: "#94A3B8", letterSpacing: "0.08em" }}>
                SELECT AN OPTION
              </p>
              {quickOptions.map((opt) => (
                <a
                  key={opt.label}
                  href={buildWhatsAppUrl(opt.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-green-50 hover:border-green-200 group"
                  style={{
                    border: "1px solid #E2E8F0",
                    color: "#1E293B",
                  }}
                >
                  <span className="text-base">{opt.emoji}</span>
                  <span className="group-hover:text-green-700 transition-colors">{opt.label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB Button */}
      <div className="relative">
        {/* Ping rings */}
        {!open && (
          <>
            <span
              className="absolute inset-0 rounded-full wa-ping"
              style={{ background: "#25D366", opacity: 0.4 }}
            />
            <span
              className="absolute inset-0 rounded-full wa-ping"
              style={{ background: "#25D366", opacity: 0.25, animationDelay: "0.6s" }}
            />
          </>
        )}
        <motion.button
          onClick={() => setOpen(!open)}
          className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-white"
          style={{
            background: "#25D366",
            boxShadow: open ? "0 8px 32px rgba(37,211,102,0.5)" : "0 8px 32px rgba(37,211,102,0.4)",
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Open WhatsApp chat"
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 } as any}
              >
                <X size={26} />
              </motion.div>
            ) : (
              <motion.div
                key="wa"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 } as any}
              >
                <WAIcon />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
