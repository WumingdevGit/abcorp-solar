import { WHATSAPP_MESSAGES } from "../utils/whatsapp";

export const services = [
  {
    id: "solar-installation",
    title: "Solar Installation",
    subtitle: "Professional Panel Setup",
    description:
      "Expert solar panel installation for homes and businesses across Nigeria. Our certified technicians ensure safe, efficient and durable solar energy system setups tailored to your specific requirements.",
    features: [
      "Solar panel installation",
      "Solar energy system setup",
      "Residential installations",
      "Commercial installations",
    ],
    icon: "Sun",
    image: "/images/gallery-1.jpg",
    whatsappMessage: WHATSAPP_MESSAGES.solarInstallation,
    color: "from-yellow-400 to-yellow-600",
  },
  {
    id: "inverters-batteries",
    title: "Inverters & Batteries",
    subtitle: "Reliable Power Backup",
    description:
      "High-quality inverter systems and battery storage solutions that keep your home or business powered when the grid fails. We provide reliable backup energy solutions for uninterrupted power supply.",
    features: [
      "Inverter solutions",
      "Battery storage systems",
      "Backup energy solutions",
      "System integration",
    ],
    icon: "Battery",
    image: "/images/inverter-battery.jpg",
    whatsappMessage: WHATSAPP_MESSAGES.inverterBattery,
    color: "from-green-500 to-green-700",
  },
  {
    id: "residential-solar",
    title: "Residential Solar Solutions",
    subtitle: "Power Your Home",
    description:
      "Customized solar energy systems designed specifically for Nigerian homes. From small apartments to large estates, we design and install residential solar solutions that match your household energy needs.",
    features: [
      "Home solar installations",
      "Household energy solutions",
      "Customized residential systems",
      "Energy independence",
    ],
    icon: "Home",
    image: "/images/residential-solar.jpg",
    whatsappMessage: WHATSAPP_MESSAGES.residential,
    color: "from-blue-500 to-blue-700",
  },
  {
    id: "commercial-solar",
    title: "Commercial Solar Solutions",
    subtitle: "Energize Your Business",
    description:
      "Scalable solar energy systems for offices, businesses, factories and commercial properties. Reduce your business electricity expenses and achieve greater energy independence with ABCORP's commercial solar solutions.",
    features: [
      "Business solar installations",
      "Office & commercial energy solutions",
      "Scalable energy systems",
      "Industrial applications",
    ],
    icon: "Building2",
    image: "/images/commercial-solar.jpg",
    whatsappMessage: WHATSAPP_MESSAGES.commercial,
    color: "from-navy-500 to-navy-700",
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    subtitle: "Keep Your System Running",
    description:
      "Comprehensive solar system maintenance, inspection and technical support services. Our team ensures your solar installation continues to perform at its best, addressing issues promptly and professionally.",
    features: [
      "Solar system maintenance",
      "Technical support",
      "System inspection & servicing",
      "Performance optimization",
    ],
    icon: "Wrench",
    image: "/images/maintenance-solar.jpg",
    whatsappMessage: WHATSAPP_MESSAGES.maintenance,
    color: "from-orange-500 to-orange-700",
  },
];
