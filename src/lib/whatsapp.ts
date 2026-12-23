/**
 * Centralized WhatsApp Business link helper.
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local & Vercel Environment Variables
 * using digits only with country code (example: 919876543210).
 */
export function getWhatsAppNumber(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  return raw.replace(/\D/g, "");
}

export function isWhatsAppConfigured(): boolean {
  const digits = getWhatsAppNumber();
  return digits.length >= 10 && digits.length <= 15;
}

export function formatWhatsAppDisplay(): string | null {
  const digits = getWhatsAppNumber();
  if (!digits) return null;
  if (digits.startsWith("91") && digits.length === 12) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export function getWhatsAppUrl(message?: string): string | null {
  if (!isWhatsAppConfigured()) return null;
  const digits = getWhatsAppNumber();
  const base = `https://wa.me/${digits}`;
  if (!message?.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}
