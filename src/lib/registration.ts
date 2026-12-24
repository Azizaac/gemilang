import { getWhatsAppUrl } from "./whatsapp.ts";
import type { Locale } from "../types/content.ts";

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

const ERROR_MESSAGES: Record<
  Locale,
  Record<
    | "fullNameShort"
    | "fullNameLetters"
    | "whatsappInvalid"
    | "emailInvalid"
    | "cityInvalid"
    | "statusInvalid"
    | "interestInvalid"
    | "reasonShort"
    | "agreeRequired",
    string
  >
> = {
  id: {
    fullNameShort: "Nama lengkap minimal 2 karakter.",
    fullNameLetters: "Nama lengkap harus mengandung huruf.",
    whatsappInvalid:
      "Masukkan nomor WhatsApp valid (9–15 angka, contoh: 087844461289).",
    emailInvalid: "Format email tidak valid (contoh: nama@email.com).",
    cityInvalid: "Domisili wajib diisi minimal 2 huruf.",
    statusInvalid: "Pilih salah satu status yang tersedia.",
    interestInvalid: "Isi bidang usaha atau minat kolaborasi Anda.",
    reasonShort: "Ceritakan alasan bergabung minimal 10 karakter.",
    agreeRequired: "Centang persetujuan etika komunitas untuk melanjutkan.",
  },
  en: {
    fullNameShort: "Full name must be at least 2 characters.",
    fullNameLetters: "Full name must include letters.",
    whatsappInvalid:
      "Enter a valid WhatsApp number (9–15 digits, e.g. +6287844461289).",
    emailInvalid: "Invalid email format (e.g. name@email.com).",
    cityInvalid: "City or country must be at least 2 letters.",
    statusInvalid: "Please select one of the available statuses.",
    interestInvalid: "Enter your business field or collaboration interest.",
    reasonShort: "Please share your reason for joining (min. 10 characters).",
    agreeRequired: "Check the community agreement box to continue.",
  },
  zh: {
    fullNameShort: "姓名至少需要 2 个字符。",
    fullNameLetters: "姓名必须包含有效文字或字母。",
    whatsappInvalid: "请输入有效的 WhatsApp 号码（9–15 位数字，例如 +6287844461289）。",
    emailInvalid: "邮箱格式无效（例如 name@email.com）。",
    cityInvalid: "请填写所在城市或国家（至少 2 个字符）。",
    statusInvalid: "请选择一个有效的当前身份。",
    interestInvalid: "请填写您的创业方向或合作意向。",
    reasonShort: "请至少输入 10 个字符说明您的加入原因。",
    agreeRequired: "请先勾选同意社区合作规范。",
  },
};

const PAYLOAD_LABELS: Record<
  Locale,
  {
    intro: (roleLabel: string) => string;
    roleMember: string;
    roleCommittee: string;
    fullName: string;
    whatsapp: string;
    email: string;
    city: string;
    status: string;
    interest: string;
    reason: string;
  }
> = {
  id: {
    intro: (roleLabel) =>
      `Halo Pengurus Anak Gemilang, saya mengajukan pendaftaran sebagai ${roleLabel}.`,
    roleMember: "Anggota",
    roleCommittee: "Pengurus (Kuota Terbatas)",
    fullName: "Nama Lengkap",
    whatsapp: "No. WhatsApp",
    email: "Email",
    city: "Domisili",
    status: "Status",
    interest: "Bidang Usaha / Minat",
    reason: "Alasan Bergabung",
  },
  en: {
    intro: (roleLabel) =>
      `Hello Anak Gemilang Committee, I am applying to join as ${roleLabel}.`,
    roleMember: "Member",
    roleCommittee: "Committee (Limited Quota)",
    fullName: "Full Name",
    whatsapp: "WhatsApp",
    email: "Email",
    city: "City / Country",
    status: "Status",
    interest: "Business / Interest",
    reason: "Reason for Joining",
  },
  zh: {
    intro: (roleLabel) =>
      `您好 Anak Gemilang 理事会，我申请加入成为${roleLabel}。`,
    roleMember: "社区会员",
    roleCommittee: "理事会成员（名额有限）",
    fullName: "姓名",
    whatsapp: "WhatsApp",
    email: "电子邮箱",
    city: "所在城市/国家",
    status: "当前身份",
    interest: "创业方向/合作意向",
    reason: "加入原因",
  },
};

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
  allowedStatuses: readonly string[],
  locale: Locale = "id"
): {
  isValid: boolean;
  isBot: boolean;
  errors: RegistrationErrors;
} {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { isValid: false, isBot: true, errors: {} };
  }

  const msg = ERROR_MESSAGES[locale];
  const errors: RegistrationErrors = {};

  const fullName = sanitizeRegistrationText(
    input.fullName,
    REGISTRATION_LIMITS.fullNameMax
  );
  if (fullName.length < REGISTRATION_LIMITS.fullNameMin) {
    errors.fullName = msg.fullNameShort;
  } else if (!HAS_LETTER_PATTERN.test(fullName)) {
    errors.fullName = msg.fullNameLetters;
  }

  if (!isValidRegistrantPhone(input.whatsapp)) {
    errors.whatsapp = msg.whatsappInvalid;
  }

  const email = sanitizeRegistrationText(
    input.email,
    REGISTRATION_LIMITS.emailMax
  );
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = msg.emailInvalid;
  }

  const city = sanitizeRegistrationText(
    input.city,
    REGISTRATION_LIMITS.cityMax
  );
  if (
    city.length < REGISTRATION_LIMITS.cityMin ||
    !HAS_LETTER_PATTERN.test(city)
  ) {
    errors.city = msg.cityInvalid;
  }

  if (!allowedStatuses.includes(input.status)) {
    errors.status = msg.statusInvalid;
  }

  const interest = sanitizeRegistrationText(
    input.interest,
    REGISTRATION_LIMITS.interestMax
  );
  if (interest.length < REGISTRATION_LIMITS.interestMin) {
    errors.interest = msg.interestInvalid;
  }

  const reason = sanitizeRegistrationText(
    input.reason,
    REGISTRATION_LIMITS.reasonMax
  );
  if (reason.length < REGISTRATION_LIMITS.reasonMin) {
    errors.reason = msg.reasonShort;
  }

  if (!input.agree) {
    errors.agree = msg.agreeRequired;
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
  input: RegistrationInput,
  locale: Locale = "id"
): { message: string; url: string } {
  const labels = PAYLOAD_LABELS[locale];
  const roleLabel =
    input.role === "pengurus" ? labels.roleCommittee : labels.roleMember;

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
      labels.intro(roleLabel),
      "",
      `${labels.fullName}: ${fullName}`,
      `${labels.whatsapp}: +${phone}`,
      `${labels.email}: ${email}`,
      `${labels.city}: ${city}`,
      `${labels.status}: ${status}`,
      `${labels.interest}: ${interest}`,
      `${labels.reason}: ${r}`,
    ].join("\n");

  let message = compose(reason);
  let url = getWhatsAppUrl(targetWhatsappNumber, message);

  while (url.length > REGISTRATION_LIMITS.maxUrlLength && reason.length > 40) {
    reason = `${reason.slice(0, reason.length - 40).trim()}...`;
    message = compose(reason);
    url = getWhatsAppUrl(targetWhatsappNumber, message);
  }

  return { message, url };
}
