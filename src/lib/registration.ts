import { getWhatsAppUrl } from "./whatsapp.ts";

export type RegistrationRole = "anggota" | "pengurus";

export interface RegistrationInput {
  role: RegistrationRole;
  fullName: string;
  whatsapp: string;
  email: string;
  city: string;
  status: string;
  interest: string;
  reason: string;
  agree: boolean;
  honeypot?: string;
}

export type RegistrationFieldKey =
  | "fullName"
  | "whatsapp"
  | "email"
  | "city"
  | "status"
  | "interest"
  | "reason"
  | "agree";

export type RegistrationErrors = Partial<Record<RegistrationFieldKey, string>>;

export const REGISTRATION_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 80,
  emailMax: 120,
  cityMin: 2,
  cityMax: 60,
  interestMin: 2,
  interestMax: 120,
  reasonMin: 10,
  reasonMax: 500,
  maxUrlLength: 1800,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HAS_LETTER_PATTERN = /\p{L}/u;

/**
 * Menghapus karakter kontrol, karakter zero-width, dan simbol markdown WhatsApp
 * agar input pengguna tidak merusak format atau menyisipkan spoofing di pesan.
 */
export function sanitizeRegistrationText(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F\u200B-\u200D\uFEFF]/g, " ")
    .replace(/[*_~`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalisasi nomor WhatsApp pendaftar (format lokal 08xx -> 628xx).
 */
export function normalizeRegistrantPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Validasi nomor WhatsApp: hanya digit/pemisah standar, 9-15 digit setelah normalisasi.
 */
export function isValidRegistrantPhone(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || /[^\d+\s()-]/.test(trimmed)) {
    return false;
  }
  const normalized = normalizeRegistrantPhone(trimmed);
  return normalized.length >= 9 && normalized.length <= 15;
}

/**
 * Validasi seluruh field formulir pendaftaran.
 */
export function validateRegistration(
  input: RegistrationInput,
  allowedStatuses: readonly string[]
): {
  isValid: boolean;
  isBot: boolean;
  errors: RegistrationErrors;
} {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { isValid: false, isBot: true, errors: {} };
  }

  const errors: RegistrationErrors = {};

  const fullName = sanitizeRegistrationText(
    input.fullName,
    REGISTRATION_LIMITS.fullNameMax
  );
  if (fullName.length < REGISTRATION_LIMITS.fullNameMin) {
    errors.fullName = "Nama lengkap minimal 2 karakter.";
  } else if (!HAS_LETTER_PATTERN.test(fullName)) {
    errors.fullName = "Nama lengkap harus mengandung huruf.";
  }

  if (!isValidRegistrantPhone(input.whatsapp)) {
    errors.whatsapp =
      "Masukkan nomor WhatsApp valid (9–15 angka, contoh: 087844461289).";
  }

  const email = sanitizeRegistrationText(
    input.email,
    REGISTRATION_LIMITS.emailMax
  );
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Format email tidak valid (contoh: nama@email.com).";
  }

  const city = sanitizeRegistrationText(
    input.city,
    REGISTRATION_LIMITS.cityMax
  );
  if (city.length < REGISTRATION_LIMITS.cityMin || !HAS_LETTER_PATTERN.test(city)) {
    errors.city = "Domisili wajib diisi minimal 2 huruf.";
  }

  if (!allowedStatuses.includes(input.status)) {
    errors.status = "Pilih salah satu status yang tersedia.";
  }

  const interest = sanitizeRegistrationText(
    input.interest,
    REGISTRATION_LIMITS.interestMax
  );
  if (interest.length < REGISTRATION_LIMITS.interestMin) {
    errors.interest = "Isi bidang usaha atau minat kolaborasi Anda.";
  }

  const reason = sanitizeRegistrationText(
    input.reason,
    REGISTRATION_LIMITS.reasonMax
  );
  if (reason.length < REGISTRATION_LIMITS.reasonMin) {
    errors.reason = "Ceritakan alasan bergabung minimal 10 karakter.";
  }

  if (!input.agree) {
    errors.agree = "Centang persetujuan etika komunitas untuk melanjutkan.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    isBot: false,
    errors,
  };
}

/**
 * Menyusun pesan pendaftaran ter-sanitasi dan URL WhatsApp dengan batas panjang aman.
 */
export function buildRegistrationPayload(
  targetWhatsappNumber: string,
  input: RegistrationInput
): { message: string; url: string } {
  const roleLabel =
    input.role === "pengurus" ? "Pengurus (Kuota Terbatas)" : "Anggota";

  const fullName = sanitizeRegistrationText(
    input.fullName,
    REGISTRATION_LIMITS.fullNameMax
  );
  const phone = normalizeRegistrantPhone(input.whatsapp);
  const email = sanitizeRegistrationText(
    input.email,
    REGISTRATION_LIMITS.emailMax
  );
  const city = sanitizeRegistrationText(
    input.city,
    REGISTRATION_LIMITS.cityMax
  );
  const status = sanitizeRegistrationText(input.status, 40);
  const interest = sanitizeRegistrationText(
    input.interest,
    REGISTRATION_LIMITS.interestMax
  );
  let reason = sanitizeRegistrationText(
    input.reason,
    REGISTRATION_LIMITS.reasonMax
  );

  const compose = (r: string) =>
    [
      `Halo Pengurus Anak Gemilang, saya mengajukan pendaftaran sebagai ${roleLabel}.`,
      "",
      `Nama Lengkap: ${fullName}`,
      `No. WhatsApp: +${phone}`,
      `Email: ${email}`,
      `Domisili: ${city}`,
      `Status: ${status}`,
      `Bidang Usaha / Minat: ${interest}`,
      `Alasan Bergabung: ${r}`,
    ].join("\n");

  let message = compose(reason);
  let url = getWhatsAppUrl(targetWhatsappNumber, message);

  // Jaga agar panjang URL tetap aman bagi semua klien WhatsApp
  while (url.length > REGISTRATION_LIMITS.maxUrlLength && reason.length > 40) {
    reason = `${reason.slice(0, reason.length - 40).trim()}...`;
    message = compose(reason);
    url = getWhatsAppUrl(targetWhatsappNumber, message);
  }

  return { message, url };
}
