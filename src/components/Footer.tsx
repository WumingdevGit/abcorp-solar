import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import AbcorpLogo from "./AbcorpLogo";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Solar Installation", href: "/services" },
  { label: "Inverters & Batteries", href: "/services" },
  { label: "Residential Solar", href: "/services" },
  { label: "Commercial Solar", href: "/services" },
  { label: "Maintenance & Support", href: "/services" },
];

export default function Footer() {
  return (
    <footer
      className="pt-16 pb-8"
      style={{
        background: "linear-gradient(180deg, #071428 0%, #050e1e 100%)",
      }}
    >
      <div className="container-xl">
        {/* Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <AbcorpLogo size="sm" variant="full" dark className="mb-5" />
            <p className="body-sm mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>
              ABCORP Nigeria Ltd — your trusted partner for reliable, affordable and sustainable
              solar energy solutions across Nigeria.
            </p>
            <p
              className="text-sm font-semibold italic mb-6"
              style={{ color: "rgba(245,197,24,0.8)" }}
            >
              ...Powering a Brighter Nigeria
            </p>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
              style={{
                background: "rgba(30,123,52,0.15)",
                border: "1px solid rgba(30,123,52,0.3)",
                color: "#3CC460",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              Reliable · Affordable · Sustainable
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="caption mb-6"
              style={{ color: "#F5C518", letterSpacing: "0.1em" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="flex items-center gap-1.5 body-sm transition-colors group"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    <ChevronRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all"
                      color="#1E7B34"
                    />
                    <span className="group-hover:text-white transition-colors">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="caption mb-6"
              style={{ color: "#F5C518", letterSpacing: "0.1em" }}
            >
              Our Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="flex items-center gap-1.5 body-sm transition-colors group"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    <ChevronRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all"
                      color="#1E7B34"
                    />
                    <span className="group-hover:text-white transition-colors">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="caption mb-6"
              style={{ color: "#F5C518", letterSpacing: "0.1em" }}
            >
              Contact Us
            </h4>
            <div className="space-y-4 mb-6">
              <a
                href="tel:07081145588"
                className="flex items-start gap-3 body-sm transition-colors group"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(245,197,24,0.12)" }}
                >
                  <Phone size={14} color="#F5C518" />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                    Phone
                  </p>
                  <p className="group-hover:text-white transition-colors">07081145588</p>
                </div>
              </a>

              <a
                href="mailto:abcorpsolarenergy@gmail.com"
                className="flex items-start gap-3 body-sm transition-colors group"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(30,123,52,0.15)" }}
                >
                  <Mail size={14} color="#3CC460" />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                    Email
                  </p>
                  <p className="group-hover:text-white transition-colors break-all">
                    abcorpsolarenergy@gmail.com
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 body-sm transition-colors group"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(37,211,102,0.12)" }}
                >
                  <MessageCircle size={14} color="#25D366" />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                    WhatsApp
                  </p>
                  <p className="group-hover:text-white transition-colors">
                    +234 708 114 5588
                  </p>
                </div>
              </a>
            </div>

            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp w-full"
              whileHover={{ scale: 1.03 } as any}
              whileTap={{ scale: 0.97 } as any}
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </motion.a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            © {new Date().getFullYear()} ABCORP Nigeria Ltd. All rights reserved.
          </p>
          <p className="text-xs font-semibold" style={{ color: "rgba(245,197,24,0.5)" }}>
            Clean Energy. A Sustainable Future.
          </p>
        </div>
      </div>
    </footer>
  );
}
