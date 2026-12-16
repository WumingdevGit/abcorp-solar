import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import AbcorpLogo from "./AbcorpLogo";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuBackdropRef = useRef<HTMLDivElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (menuBackdropRef.current) {
      menuBackdropRef.current.style.pointerEvents = menuOpen ? "auto" : "none";
    }

    if (menuPanelRef.current) {
      menuPanelRef.current.style.pointerEvents = menuOpen ? "auto" : "none";
      menuPanelRef.current.setAttribute("aria-hidden", String(!menuOpen));
      menuPanelRef.current.inert = !menuOpen;
    }
  }, [menuOpen]);

  const isHome = location.pathname === "/";
  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[330]"
        style={{
          background: scrolled || !isHome
            ? "rgba(11,31,62,0.98)"
            : "transparent",
          backdropFilter: scrolled || !isHome ? "blur(20px)" : "none",
          borderBottom: scrolled || !isHome
            ? "1px solid rgba(255,255,255,0.08)"
            : "none",
          boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.25)" : "none",
          transition: "all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
        }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } as any}
      >
        <div className="container-xl">
          <div
            className="flex items-center justify-between"
            style={{ height: "clamp(64px, 6vw, 80px)" }}
          >
            {/* Logo */}
            <Link to="/" className="flex items-center focus:outline-none">
              <AbcorpLogo size="sm" variant="full" dark />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="relative px-4 py-2 text-sm font-semibold transition-colors duration-200 group"
                  style={{
                    color: isActive(link.href)
                      ? "#F5C518"
                      : "rgba(255,255,255,0.8)",
                  }}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                      style={{ background: "#F5C518" }}
                    />
                  )}
                  <span
                    className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full opacity-0 group-hover:opacity-60 transition-opacity"
                    style={{ background: "#F5C518" }}
                  />
                </Link>
              ))}
            </div>

            {/* Right side CTAs */}
            <div className="flex items-center gap-3">
              {/* Phone — desktop only */}
              <a
                href="tel:07081145588"
                className="hidden xl:flex items-center gap-2 text-sm font-medium"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                <Phone size={14} />
                <span>07081145588</span>
              </a>

              <div className="hidden lg:block w-px h-5 opacity-20 bg-white" />

              {/* WhatsApp CTA */}
              <motion.a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex btn btn-whatsapp btn-sm"
                whileHover={{ scale: 1.04 } as any}
                whileTap={{ scale: 0.96 } as any}
              >
                <MessageCircle size={15} />
                <span className="hidden md:inline">Free Consultation</span>
                <span className="md:hidden">WhatsApp</span>
              </motion.a>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2.5 rounded-xl transition-colors"
                style={{
                  color: "white",
                  background: menuOpen ? "rgba(255,255,255,0.12)" : "transparent",
                }}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-menu"
              >
                <AnimatePresence mode="wait">
                  {menuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 } as any}
                    >
                      <X size={22} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 } as any}
                    >
                      <Menu size={22} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu-backdrop"
              ref={menuBackdropRef}
              className="fixed inset-0 z-[310] lg:hidden"
              style={{
                background: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(4px)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-navigation-menu"
              ref={menuPanelRef}
              id="mobile-navigation-menu"
              className="fixed right-0 bottom-0 z-[320] w-80 max-w-[88vw] lg:hidden flex flex-col"
              style={{
                top: "clamp(64px, 6vw, 80px)",
                background: "#0B1F3E",
              }}
              aria-hidden={!menuOpen}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 } as any}
            >
              {/* Panel header */}
              <div
                className="flex items-center justify-between px-6 py-5"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
              >
                <AbcorpLogo size="xs" variant="full" dark />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-xl"
                  style={{ color: "rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.08)" }}
                  aria-label="Close navigation menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.055, duration: 0.3 } as any}
                  >
                    <Link
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-3.5 rounded-xl font-semibold text-sm transition-all"
                      style={{
                        color: isActive(link.href) ? "#F5C518" : "rgba(255,255,255,0.75)",
                        background: isActive(link.href) ? "rgba(245,197,24,0.1)" : "transparent",
                      }}
                    >
                      {link.label}
                      {isActive(link.href) && (
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: "#F5C518" }}
                        />
                      )}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom actions */}
              <div
                className="px-5 py-6 space-y-3"
                style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
              >
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp w-full"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>
                <a
                  href="tel:07081145588"
                  className="btn btn-outline-white w-full text-sm"
                >
                  <Phone size={16} />
                  07081145588
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    </>
  );
}
