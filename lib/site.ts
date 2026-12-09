// TODO: replace the placeholder email with the real one.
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
  address: "Al Khabeesi, Dubai, UAE",
  notifyEmail: "iqbalsaid99@gmail.com", // form enquiries are emailed here via Resend
  gaId: "G-FJQRD368PR", // Google Analytics 4 measurement ID
  // Google Ads conversion tracking. Paste the tag ID ("AW-123456789") and the
  // label of each conversion action from Google Ads > Goals > Conversions >
  // (action) > Tag setup > "Use Google tag" (the part after the slash in
  // send_to: 'AW-123456789/AbC-D_efG'). Empty values switch that part off.
  // Account: Top Tier Technical Services. All three events currently report to
  // the "Water heater" conversion action; give each its own label once separate
  // actions (call / WhatsApp / form) are created in Google Ads.
  adsId: "AW-16642476113",
  adsConversionLabels: {
    phone_click: "PaiqCNrK0IAaENGQ4P89",
    whatsapp_click: "PaiqCNrK0IAaENGQ4P89",
    generate_lead: "PaiqCNrK0IAaENGQ4P89",
  },
  // Public profiles of this business (Google Business Profile, Facebook, Instagram,
  // LinkedIn, directory listings...). Added to the structured data as `sameAs` so
  // search engines and AI agents can confirm it is the same business. Add real URLs only.
  sameAs: [] as string[],
  operator: "Top Tier Technical Services",
  operatorUrl: "https://www.toptiertechservices.com",
  // The operator's contact details (from its own website), for its Organization node.
  operatorPhone: "+971 52 827 7836",
  operatorEmail: "info@toptiertechservices.com",
  operatorAddress: { street: "Al Shaikh Building 05, Al Khabeesi", locality: "Dubai", region: "Dubai", country: "AE" },
  // The operator's public profiles (from its own website), listed as its sameAs.
  operatorSameAs: [
    "https://www.instagram.com/toptiertechservices",
    "https://www.facebook.com/toptiertechservices",
    "https://maps.google.com/maps?cid=9247773250980351581",
  ],
  hours: "8 AM – 8 PM, 7 days a week",
};
