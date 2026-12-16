export const WA_NUMBER = "2347081154588";
export const WA_BASE = `https://wa.me/${WA_NUMBER}`;

export const WHATSAPP_MESSAGES = {
  general: "Hello ABCORP Nigeria Ltd. I would like to know more about your solar energy solutions.",
  consultation: "Hello ABCORP Nigeria Ltd. I would like to schedule a free consultation to discuss my solar energy needs.",
  solarInstallation: "Hello ABCORP. I am interested in your solar installation services. I would like to discuss my requirements.",
  residential: "Hello ABCORP. I am interested in a residential solar solution for my home.",
  commercial: "Hello ABCORP. I would like to enquire about solar solutions for my business.",
  inverterBattery: "Hello ABCORP. I would like to enquire about your inverter and battery solutions.",
  maintenance: "Hello ABCORP. I need assistance with solar system maintenance and support.",
  quotation: "Hello ABCORP. I would like to request a quotation for a solar energy solution.",
};

export function buildWhatsAppUrl(message: string): string {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string): void {
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}
