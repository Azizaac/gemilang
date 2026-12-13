import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getWhatsAppStatus,
  getWhatsAppUrl,
  isValidWhatsAppNumber,
  normalizeWhatsAppNumber,
} from "./whatsapp.ts";

describe("WhatsApp helper utilities", () => {
  it("normalizes numbers by stripping +, spaces, dashes, and parentheses", () => {
    assert.equal(normalizeWhatsAppNumber("+62 812-3456-7890"), "6281234567890");
    assert.equal(normalizeWhatsAppNumber(" (0812) 345 678 "), "0812345678");
    assert.equal(normalizeWhatsAppNumber(""), "");
  });

  it("validates international length safely", () => {
    assert.equal(isValidWhatsAppNumber("6281234567890"), true);
    assert.equal(isValidWhatsAppNumber("+62 812 3456"), true);
    assert.equal(isValidWhatsAppNumber("12345"), false);
    assert.equal(isValidWhatsAppNumber(""), false);
  });

  it("returns # when WhatsApp number is empty or invalid", () => {
    assert.equal(getWhatsAppUrl("", "Halo Anak Gemilang"), "#");
    assert.equal(getWhatsAppUrl("   ", "Halo Anak Gemilang"), "#");
    assert.equal(getWhatsAppUrl("123", "Halo"), "#");
  });

  it("builds properly encoded wa.me URL when configured", () => {
    const url = getWhatsAppUrl(
      "+62 812-3456-7890",
      "Halo Anak Gemilang! Saya ingin bertanya."
    );
    assert.equal(
      url,
      "https://wa.me/6281234567890?text=Halo%20Anak%20Gemilang!%20Saya%20ingin%20bertanya."
    );
  });

  it("reports configuration status accurately", () => {
    assert.deepEqual(getWhatsAppStatus(""), {
      isConfigured: false,
      normalizedNumber: "",
    });
    assert.deepEqual(getWhatsAppStatus("+62 812-3456-7890"), {
      isConfigured: true,
      normalizedNumber: "6281234567890",
    });
  });
});
