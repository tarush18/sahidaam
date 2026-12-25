const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelProductionHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
  process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL?.trim();

function resolveBaseUrl() {
  if (configuredSiteUrl && /^https?:\/\//.test(configuredSiteUrl)) {
    return configuredSiteUrl.replace(/\/$/, "");
  }
  if (vercelProductionHost) {
    return `https://${vercelProductionHost.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  brandName: "SahiDaam",
  taglineHi: "खर्च करने से पहले, हमसे पूछो।",
  taglineEn: "Your Money. Your Choice. Our Independent Advice.",
  positioningEn: "Independent Buying & Repair Advisor",
  positioningHi: "स्वतंत्र खरीद और रिपेयर सलाहकार",
  baseUrl: resolveBaseUrl(),
  /**
   * Configurable contact & social placeholders.
   * Replace these before production launch — intentionally kept non-fabricated.
   */
  contact: {
    email: "hello@sahidaam.example",
    supportHoursEn: "Mon – Sat, 10:00 AM – 7:00 PM IST (Configurable)",
    supportHoursHi: "सोमवार – शनिवार, सुबह 10:00 – शाम 7:00 बजे (कॉन्फ़िगरेबल)",
    phoneLabel: "[Configure Business Phone]",
    whatsappLabel: "[Configure WhatsApp Link]",
    locationEn: "India (Online Advisory — Address Configurable)",
    locationHi: "भारत (ऑनलाइन सलाह — पता कॉन्फ़िगरेबल)",
  },
  social: {
    instagram: "https://www.instagram.com/sahidaam.in/",
    youtube: "#youtube-url-placeholder",
    linkedin: "#linkedin-url-placeholder",
    x: "#x-url-placeholder",
  },
} as const;
