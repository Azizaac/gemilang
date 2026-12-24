import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildRegistrationPayload,
  isValidRegistrantPhone,
  normalizeRegistrantPhone,
  sanitizeRegistrationText,
  validateRegistration,
  type RegistrationInput,
} from "./registration.ts";

const ALLOWED_STATUSES = [
  "SMA",
  "SMK",
  "Kuliah",
  "Pekerja Muda",
  "Pebisnis / Lainnya",
] as const;

const validInput: RegistrationInput = {
  role: "anggota",
  fullName: "Budi Santoso",
  whatsapp: "0878-4446-1289",
  email: "budi@example.com",
  city: "Purwokerto",
  status: "Kuliah",
  interest: "Kuliner & Digital",
  reason: "Ingin belajar membangun bisnis dan memperluas relasi kolaborasi.",
  agree: true,
};

describe("Registration validation and sanitization", () => {
  it("accepts clean valid submissions", () => {
    const result = validateRegistration(validInput, ALLOWED_STATUSES);
    assert.equal(result.isValid, true);
    assert.equal(result.isBot, false);
    assert.deepEqual(result.errors, {});
  });

  it("rejects invalid email, short/alphabetic phone, unknown status, and short reason", () => {
    const result = validateRegistration(
      {
        ...validInput,
        fullName: "12345",
        whatsapp: "abc123",
        email: "bukan-email",
        city: "1",
        status: "Hacker",
        interest: "a",
        reason: "mau ikut",
        agree: false,
      },
      ALLOWED_STATUSES
    );
    assert.equal(result.isValid, false);
    assert.ok(result.errors.fullName);
    assert.ok(result.errors.whatsapp);
    assert.ok(result.errors.email);
    assert.ok(result.errors.city);
    assert.ok(result.errors.status);
    assert.ok(result.errors.interest);
    assert.ok(result.errors.reason);
    assert.ok(result.errors.agree);
  });

  it("returns localized validation errors and WhatsApp payloads for EN and ZH", () => {
    const enRes = validateRegistration(
      { ...validInput, email: "bad" },
      ALLOWED_STATUSES,
      "en"
    );
    assert.equal(enRes.isValid, false);
    assert.ok(enRes.errors.email?.includes("Invalid email"));

    const zhRes = validateRegistration(
      { ...validInput, fullName: "陈明", city: "上海", email: "bad" },
      ["大学生"],
      "zh"
    );
    assert.equal(zhRes.isValid, false);
    assert.ok(zhRes.errors.email?.includes("邮箱格式无效"));

    const zhPayload = buildRegistrationPayload(
      "6287844461289",
      {
        ...validInput,
        fullName: "陈明",
        city: "上海",
        status: "大学生",
        reason: "希望加入社区学习并与青年创业者合作。",
      },
      "zh"
    );
    assert.ok(zhPayload.message.includes("社区会员"));
    assert.ok(zhPayload.url.startsWith("https://wa.me/6287844461289?text="));
  });

  it("blocks honeypot-filled automated submissions silently", () => {
    const result = validateRegistration(
      { ...validInput, honeypot: "https://spam.example" },
      ALLOWED_STATUSES
    );
    assert.equal(result.isValid, false);
    assert.equal(result.isBot, true);
  });

  it("normalizes Indonesian local numbers and validates phone characters", () => {
    assert.equal(normalizeRegistrantPhone("0878-4446-1289"), "6287844461289");
    assert.equal(normalizeRegistrantPhone("+62 812 3456 7890"), "6281234567890");
    assert.equal(isValidRegistrantPhone("087844461289"), true);
    assert.equal(isValidRegistrantPhone("08123"), false);
    assert.equal(isValidRegistrantPhone("0812abc45678"), false);
  });

  it("strips control characters and WhatsApp markdown spoofing tokens", () => {
    const cleaned = sanitizeRegistrationText(
      "Budi\r\n*ADMIN* _inject_ ~fake~ `code`\u200B",
      80
    );
    assert.equal(cleaned, "Budi ADMIN inject fake code");
  });

  it("builds safe wa.me URL within maximum length budget", () => {
    const longReason = "Kolaborasi bisnis jangka panjang. ".repeat(30);
    const { message, url } = buildRegistrationPayload("6287844461289", {
      ...validInput,
      role: "pengurus",
      reason: longReason,
    });
    assert.ok(message.includes("Pengurus (Kuota Terbatas)"));
    assert.ok(message.includes("+6287844461289"));
    assert.ok(url.startsWith("https://wa.me/6287844461289?text="));
    assert.ok(url.length <= 1800);
  });
});
