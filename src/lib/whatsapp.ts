export interface WhatsAppConfigStatus {
  isConfigured: boolean;
  normalizedNumber: string;
}

/**
 * Menghapus semua karakter non-digit dari nomor WhatsApp.
 */
export function normalizeWhatsAppNumber(number: string): string {
  return number.replace(/\D/g, "");
}

/**
 * Memeriksa apakah nomor WhatsApp valid dalam format internasional (8-15 digit).
 */
export function isValidWhatsAppNumber(number: string): boolean {
  const normalized = normalizeWhatsAppNumber(number);
  return normalized.length >= 8 && normalized.length <= 15;
}

/**
 * Mengembalikan status konfigurasi nomor WhatsApp secara aman.
 */
export function getWhatsAppStatus(number: string): WhatsAppConfigStatus {
  const normalizedNumber = normalizeWhatsAppNumber(number);
  return {
    isConfigured: isValidWhatsAppNumber(normalizedNumber),
    normalizedNumber,
  };
}

/**
 * Membuat tautan WhatsApp Click to Chat dengan pesan ter-encode.
 * Mengembalikan "#" jika nomor belum dikonfigurasi atau tidak valid.
 */
export function getWhatsAppUrl(number: string, message: string): string {
  const normalizedNumber = normalizeWhatsAppNumber(number);
  if (!isValidWhatsAppNumber(normalizedNumber)) {
    return "#";
  }
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return `https://wa.me/${normalizedNumber}`;
  }
  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(trimmedMessage)}`;
}
