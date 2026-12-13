const rawWhatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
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
  whatsappNumber: rawWhatsappNumber.trim(),
  siteUrl: normalizeSiteUrl(rawSiteUrl),
  isDevelopment: process.env.NODE_ENV === "development",
} as const;

if (typeof window === "undefined" && !siteConfig.whatsappNumber.replace(/\D/g, "")) {
  console.warn(
    "[Anak Gemilang] NEXT_PUBLIC_WHATSAPP_NUMBER belum dikonfigurasi. CTA WhatsApp akan berada dalam mode nonaktif sampai nomor resmi ditambahkan di environment variables."
  );
}
