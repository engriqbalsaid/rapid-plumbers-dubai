// TODO: replace the placeholder email and address with the real ones.
const WA_NUMBER = "971528277836";
// Pre-filled text when a visitor taps a WhatsApp button.
const WA_MESSAGE = "Hello Rapid Plumbers Dubai, I need a plumber.\n\nService needed:\nArea / building:\nProblem:";

export const SITE = {
  name: "Rapid Plumbers Dubai",
  url: "https://rapidplumbersdubai.com",
  phone: "+971 52 827 7836",
  phoneHref: `tel:+${WA_NUMBER}`,
  whatsappBase: `https://wa.me/${WA_NUMBER}`,
  whatsapp: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`,
  email: "info@rapidplumbersdubai.com",
  address: "Business Bay, Dubai, UAE",
  notifyEmail: "iqbalsaid99@gmail.com", // form enquiries are emailed here via Resend
  gaId: "G-FJQRD368PR", // Google Analytics 4 measurement ID
  operator: "Top Tier Technical Services",
  operatorUrl: "https://www.toptiertechservices.com",
  hours: "24 hours, 7 days a week",
};
