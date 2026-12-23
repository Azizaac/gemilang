const DEFAULT_WHATSAPP_NUMBER = "6287844461289";

const rawWhatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? DEFAULT_WHATSAPP_NUMBER;
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

function normalizeSiteUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    return parsed.toString().replace(/\/+$/, "");
  } catch {
    return "";
  }
}

export const siteConfig = {
  name: "ANAK GEMILANG",
  whatsappNumber: rawWhatsappNumber.trim() || DEFAULT_WHATSAPP_NUMBER,
  siteUrl: normalizeSiteUrl(rawSiteUrl),
  isDevelopment: process.env.NODE_ENV === "development",
} as const;
