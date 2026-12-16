import { motion } from "framer-motion";
import { CheckCircle, Target, Eye, Heart, MessageCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import HomeFinalCTA from "../components/HomeFinalCTA";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../utils/whatsapp";

const values = [
  {
    icon: <Target size={22} />,
    title: "Our Mission",
    text: "To make reliable, affordable solar energy accessible to every Nigerian home and business — reducing dependence on grid electricity and contributing to a cleaner environment.",
    color: "#1E7B34",
  },
  {
    icon: <Eye size={22} />,
    title: "Our Vision",
    text: "A Nigeria powered by clean, sustainable energy where every community has access to reliable electricity through solar technology.",
    color: "#F5C518",
  },
  {
    icon: <Heart size={22} />,
    title: "Our Commitment",
    text: "We are committed to professional service, quality installations and genuine care for our customers' energy independence and long-term satisfaction.",
    color: "#0B1F3E",
  },
];

const promises = [
  "Professional, trained solar installation technicians",
  "Quality solar panels, inverters and battery systems",
  "Customised solutions for your specific energy requirements",
  "Transparent consultation and pricing guidance",
  "Ongoing maintenance and technical support",
  "Dedicated customer service from first contact onwards",
];

export default function AboutPage() {
  const { ref: s1ref, isInView: s1 } = useScrollReveal(0.08);
  const { ref: s2ref, isInView: s2 } = useScrollReveal(0.08);
  const { ref: s3ref, isInView: s3 } = useScrollReveal(0.08);

  return (
    <>
      <PageHero
        label="About ABCORP"
        title="Building a Brighter Future"
        highlight="Through Clean Energy."
        subtitle="ABCORP Nigeria Ltd is your trusted partner for reliable, affordable and sustainable solar energy solutions across Nigeria."
        image="/images/about-team.jpg"
      />

      {/* Company Intro Section */}
      <section className="section-pad section-white overflow-hidden">
        <div className="container-xl">
          <div className="editorial-grid-2">
            <motion.div
              ref={s1ref}
              initial={{ opacity: 0, x: -60 }}
              animate={s1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9 } as any}
            >
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{ boxShadow: "0 24px 64px rgba(11,31,62,0.15)" }}
              >
                <img
                  src="/images/about-team.jpg"
                  alt="ABCORP Nigeria solar team"
                  className="w-full h-[500px] object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(11,31,62,0.5) 0%, transparent 60%)",
                  }}
                />
              </div>
              <div className="absolute -top-5 -left-5 w-20 h-20 rounded-2xl -z-10" style={{ background: "linear-gradient(135deg, #1E7B34, #3CC460)" }} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={s1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 } as any}
            >
              <span className="label-pill label-pill-green mb-5">Who We Are</span>
              <h2 className="display-md mb-6" style={{ color: "#0B1F3E" }}>
                Nigeria's Trusted
                <br />
                <span className="text-gradient-green">Solar Energy Partner</span>
              </h2>
              <p className="body-lg mb-5" style={{ color: "#475569" }}>
                ABCORP Nigeria Ltd is a solar energy solutions company committed to delivering
                professional solar installations and clean energy services across Nigeria.
              </p>
              <p className="body-md mb-5" style={{ color: "#64748B" }}>
                We work with homeowners, businesses, offices and organisations — providing
                everything from solar panel installation and inverter systems to battery
                storage and ongoing technical support.
              </p>
              <p className="body-md mb-8" style={{ color: "#64748B" }}>
                Our focus is simple: make solar energy accessible, reliable and genuinely
                beneficial for Nigerian customers. We believe that clean energy should be
                within reach for every home and business.
              </p>
              <motion.a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                whileHover={{ scale: 1.03 } as any}
                whileTap={{ scale: 0.97 } as any}
              >
                <MessageCircle size={18} />
                Get in Touch
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <section className="section-pad" style={{ background: "#F7F8FA" }}>
        <div className="container-xl">
          <motion.div
            ref={s2ref}
            className="text-center mb-14"
            initial={{ opacity: 0, y: 25 }}
            animate={s2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 } as any}
          >
            <span className="label-pill label-pill-navy mb-4">Our Foundation</span>
            <h2 className="display-md" style={{ color: "#0B1F3E" }}>
              Mission, Vision &{" "}
              <span className="text-gradient-green">Values</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                className="card-premium p-8"
                initial={{ opacity: 0, y: 40 }}
                animate={s2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.1 } as any}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: val.color + "14", color: val.color === "#F5C518" ? "#E6A800" : val.color }}
                >
                  {val.icon}
                </div>
                <div
                  className="w-10 h-1 rounded-full mb-5"
                  style={{ background: val.color }}
                />
                <h3 className="heading-lg mb-4" style={{ color: "#0B1F3E" }}>
                  {val.title}
                </h3>
                <p className="body-md" style={{ color: "#64748B" }}>
                  {val.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="section-pad section-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              ref={s3ref}
              initial={{ opacity: 0, x: -50 }}
              animate={s3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 } as any}
            >
              <span className="label-pill label-pill-green mb-5">Our Promise</span>
              <h2 className="display-md mb-6" style={{ color: "#0B1F3E" }}>
                What You Can{" "}
                <span className="text-gradient-green">Expect From Us</span>
              </h2>
              <p className="body-lg mb-8" style={{ color: "#475569" }}>
                When you work with ABCORP Nigeria Ltd, you receive a professional, transparent
                and dependable service experience from first contact to completed installation
                and beyond.
              </p>

              <div className="space-y-4 mb-10">
                {promises.map((p) => (
                  <div key={p} className="flex items-start gap-3">
                    <CheckCircle size={18} color="#1E7B34" className="shrink-0 mt-0.5" />
                    <span className="body-md" style={{ color: "#475569" }}>{p}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <motion.a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  whileHover={{ scale: 1.03 } as any}
                  whileTap={{ scale: 0.97 } as any}
                >
                  <MessageCircle size={18} />
                  Free Consultation
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={s3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 } as any}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden" style={{ boxShadow: "0 24px 64px rgba(11,31,62,0.15)" }}>
                <img
                  src="/images/hero-solar.jpg"
                  alt="Solar installation by ABCORP Nigeria"
                  className="w-full h-[440px] object-cover"
                  loading="lazy"
                />
              </div>
              <div
                className="absolute -bottom-6 -left-6 p-6 rounded-2xl glass-dark max-w-xs"
              >
                <p className="text-white font-bold text-sm mb-1">
                  Clean Energy. Sustainable Future.
                </p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                  Every installation contributes to a greener Nigeria.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <HomeFinalCTA />
    </>
  );
}
