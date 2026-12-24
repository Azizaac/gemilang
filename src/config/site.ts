const DEFAULT_WHATSAPP_NUMBER = "6287844461289";

const rawWhatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? DEFAULT_WHATSAPP_NUMBER;

function resolveRawSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL?.trim()) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`;
  }
  if (process.env.VERCEL_URL?.trim()) {
    return `https://${process.env.VERCEL_URL.trim()}`;
  }
  return "";
}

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
  siteUrl: normalizeSiteUrl(resolveRawSiteUrl()),
  isDevelopment: process.env.NODE_ENV === "development",
} as const;
