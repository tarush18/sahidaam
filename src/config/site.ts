const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteConfig = {
  brandName: "SahiDaam",
  taglineHi: "खर्च करने से पहले, हमसे पूछो।",
  taglineEn: "Your Money. Your Choice. Our Independent Advice.",
  positioningEn: "Independent Buying & Repair Advisor",
  positioningHi: "स्वतंत्र खरीद और रिपेयर सलाहकार",
  baseUrl:
    configuredSiteUrl && /^https?:\/\//.test(configuredSiteUrl)
      ? configuredSiteUrl.replace(/\/$/, "")
      : "http://localhost:3000",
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
