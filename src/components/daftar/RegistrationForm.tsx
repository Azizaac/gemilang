"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ShieldCheck,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";
import {
  buildRegistrationPayload,
  REGISTRATION_LIMITS,
  validateRegistration,
  type RegistrationErrors,
  type RegistrationFieldKey,
  type RegistrationRole,
} from "@/lib/registration";
import { cn } from "@/lib/utils";

interface FormFields {
  fullName: string;
  whatsapp: string;
  email: string;
  city: string;
  status: string;
  interest: string;
  reason: string;
  agree: boolean;
  honeypot: string;
}

const FIELD_ORDER: RegistrationFieldKey[] = [
  "fullName",
  "whatsapp",
  "email",
  "city",
  "status",
  "interest",
  "reason",
  "agree",
];

const FIELD_DOM_IDS: Record<RegistrationFieldKey, string> = {
  fullName: "full_name",
  whatsapp: "whatsapp",
  email: "email",
  city: "city",
  status: "status_group",
  interest: "interest",
  reason: "reason",
  agree: "agree_checkbox",
};

export function RegistrationForm() {
  const searchParams = useSearchParams();
  const initialRole: RegistrationRole =
    searchParams.get("peran") === "pengurus" ? "pengurus" : "anggota";

  const [role, setRole] = useState<RegistrationRole>(initialRole);
  const [fields, setFields] = useState<FormFields>({
    fullName: "",
    whatsapp: "",
    email: "",
    city: "",
    status: siteContent.daftar.statusOptions[0] ?? "SMA",
    interest: "",
    reason: "",
    agree: false,
    honeypot: "",
  });
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [submission, setSubmission] = useState<{
    url: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const cooldownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current) clearTimeout(cooldownTimerRef.current);
    };
  }, []);

  const updateField = <K extends keyof FormFields>(
    key: K,
    value: FormFields[K]
  ) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as RegistrationFieldKey];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (cooldown) return;

    const result = validateRegistration(
      { ...fields, role },
      siteContent.daftar.statusOptions
    );

    if (result.isBot) {
      return;
    }

    if (!result.isValid) {
      setErrors(result.errors);
      setSubmission(null);
      const firstInvalidKey = FIELD_ORDER.find((k) => Boolean(result.errors[k]));
      if (firstInvalidKey) {
        const targetEl = document.getElementById(FIELD_DOM_IDS[firstInvalidKey]);
        targetEl?.focus();
      }
      return;
    }

    setErrors({});
    const payload = buildRegistrationPayload(siteConfig.whatsappNumber, {
      ...fields,
      role,
    });

    window.open(payload.url, "_blank", "noopener,noreferrer");
    setSubmission({
      url: payload.url,
      message: payload.message,
    });
    setCopied(false);

    setCooldown(true);
    cooldownTimerRef.current = setTimeout(() => setCooldown(false), 3000);
  };

  const handleCopyMessage = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-[21px] font-extrabold tracking-[-0.02em] text-obsidian">
          Formulir pengajuan {role === "pengurus" ? "pengurus" : "anggota"}
        </h2>
        <p className="mt-1.5 text-[14px] text-muted">
          Semua kolom wajib diisi dengan data valid. Data diteruskan langsung ke
          WhatsApp resmi pengurus tanpa disimpan di server.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[24px] border border-obsidian/14 bg-cream-light p-6 shadow-soft md:p-8"
      >
        {/* Honeypot anti-bot field (hidden from real users & assistive tech) */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website_hp">Website</label>
          <input
            id="website_hp"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={fields.honeypot}
            onChange={(e) => updateField("honeypot", e.target.value)}
          />
        </div>

        {/* Sleek Animated Sliding Segmented Role Switcher */}
        <fieldset className="mb-7">
          <legend className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-muted">
            Pilihan Peran
          </legend>

          <div
            role="radiogroup"
            aria-label="Pilihan peran pendaftaran"
            className="relative mt-2.5 grid grid-cols-2 rounded-full border border-obsidian/14 bg-cream-tint p-1.5"
          >
            {/* GPU-composited sliding obsidian capsule */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-obsidian shadow-soft transition-transform duration-200"
              style={{
                transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                transform:
                  role === "pengurus" ? "translateX(100%)" : "translateX(0%)",
              }}
            />

            <button
              type="button"
              role="radio"
              aria-checked={role === "anggota"}
              onClick={() => setRole("anggota")}
              className={cn(
                "relative z-10 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2 text-[13.5px] font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian",
                role === "anggota" ? "text-cream" : "text-obsidian/75 hover:text-obsidian"
              )}
            >
              <Users className="size-4 shrink-0" aria-hidden="true" />
              <span>Anggota</span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={role === "pengurus"}
              onClick={() => setRole("pengurus")}
              className={cn(
                "relative z-10 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2 text-[13.5px] font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian",
                role === "pengurus" ? "text-cream" : "text-obsidian/75 hover:text-obsidian"
              )}
            >
              <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
              <span>Pengurus</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[9.5px] font-extrabold tracking-[0.12em] transition-colors duration-200",
                  role === "pengurus"
                    ? "bg-cream text-obsidian"
                    : "bg-obsidian text-cream"
                )}
              >
                TERBATAS
              </span>
            </button>
          </div>
        </fieldset>

        {errorCount > 0 && (
          <div
            role="alert"
            className="mb-6 rounded-2xl border border-obsidian bg-cream-tint px-4 py-3.5 text-[13.5px] font-semibold text-obsidian"
          >
            Ada {errorCount} kolom yang perlu diperbaiki. Periksa pesan di bawah
            masing-masing kolom.
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label
              htmlFor="full_name"
              className="block text-[13.5px] font-semibold text-obsidian"
            >
              Nama lengkap
            </label>
            <input
              id="full_name"
              name="full_name"
              type="text"
              required
              maxLength={REGISTRATION_LIMITS.fullNameMax}
              autoComplete="name"
              placeholder="Nama sesuai identitas"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "err_full_name" : undefined}
              value={fields.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              className={cn(
                "mt-1.5 h-12 w-full rounded-xl border bg-cream/45 px-4 text-[14.5px] text-obsidian placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/20",
                errors.fullName
                  ? "border-obsidian ring-1 ring-obsidian/40"
                  : "border-obsidian/16 focus:border-obsidian"
              )}
            />
            {errors.fullName && (
              <p
                id="err_full_name"
                className="mt-1.5 text-[12.5px] font-semibold text-obsidian"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="whatsapp"
                className="block text-[13.5px] font-semibold text-obsidian"
              >
                Nomor WhatsApp
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="tel"
                required
                maxLength={20}
                autoComplete="tel"
                placeholder="087844461289"
                aria-invalid={Boolean(errors.whatsapp)}
                aria-describedby={errors.whatsapp ? "err_whatsapp" : undefined}
                value={fields.whatsapp}
                onChange={(e) => updateField("whatsapp", e.target.value)}
                className={cn(
                  "mt-1.5 h-12 w-full rounded-xl border bg-cream/45 px-4 text-[14.5px] text-obsidian placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/20",
                  errors.whatsapp
                    ? "border-obsidian ring-1 ring-obsidian/40"
                    : "border-obsidian/16 focus:border-obsidian"
                )}
              />
              {errors.whatsapp && (
                <p
                  id="err_whatsapp"
                  className="mt-1.5 text-[12.5px] font-semibold text-obsidian"
                >
                  {errors.whatsapp}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[13.5px] font-semibold text-obsidian"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={REGISTRATION_LIMITS.emailMax}
                autoComplete="email"
                placeholder="nama@email.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "err_email" : undefined}
                value={fields.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={cn(
                  "mt-1.5 h-12 w-full rounded-xl border bg-cream/45 px-4 text-[14.5px] text-obsidian placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/20",
                  errors.email
                    ? "border-obsidian ring-1 ring-obsidian/40"
                    : "border-obsidian/16 focus:border-obsidian"
                )}
              />
              {errors.email && (
                <p
                  id="err_email"
                  className="mt-1.5 text-[12.5px] font-semibold text-obsidian"
                >
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="city"
              className="block text-[13.5px] font-semibold text-obsidian"
            >
              Domisili
            </label>
            <input
              id="city"
              name="city"
              type="text"
              required
              maxLength={REGISTRATION_LIMITS.cityMax}
              placeholder="Purwokerto / Jakarta / Luar Negeri"
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "err_city" : undefined}
              value={fields.city}
              onChange={(e) => updateField("city", e.target.value)}
              className={cn(
                "mt-1.5 h-12 w-full rounded-xl border bg-cream/45 px-4 text-[14.5px] text-obsidian placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/20",
                errors.city
                  ? "border-obsidian ring-1 ring-obsidian/40"
                  : "border-obsidian/16 focus:border-obsidian"
              )}
            />
            {errors.city && (
              <p
                id="err_city"
                className="mt-1.5 text-[12.5px] font-semibold text-obsidian"
              >
                {errors.city}
              </p>
            )}
          </div>

          {/* Status Selector: Tactile Pill Chips (replaces misaligned native select) */}
          <fieldset>
            <legend className="block text-[13.5px] font-semibold text-obsidian">
              Status saat ini
            </legend>
            <div
              id="status_group"
              tabIndex={-1}
              role="radiogroup"
              aria-label="Status saat ini"
              className="mt-2 flex flex-wrap gap-2"
            >
              {siteContent.daftar.statusOptions.map((option) => {
                const selected = fields.status === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => updateField("status", option)}
                    className={cn(
                      "inline-flex min-h-10 cursor-pointer items-center rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian",
                      selected
                        ? "border-obsidian bg-obsidian text-cream"
                        : "border-obsidian/16 bg-cream/60 text-obsidian hover:border-obsidian/55 hover:bg-cream-tint/60"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {errors.status && (
              <p className="mt-1.5 text-[12.5px] font-semibold text-obsidian">
                {errors.status}
              </p>
            )}
          </fieldset>

          <div>
            <label
              htmlFor="interest"
              className="block text-[13.5px] font-semibold text-obsidian"
            >
              Bidang usaha / minat kolaborasi
            </label>
            <input
              id="interest"
              name="interest"
              type="text"
              required
              maxLength={REGISTRATION_LIMITS.interestMax}
              placeholder="Contoh: F&B, digital agency, ekspor, atau sedang merintis usaha"
              aria-invalid={Boolean(errors.interest)}
              aria-describedby={errors.interest ? "err_interest" : undefined}
              value={fields.interest}
              onChange={(e) => updateField("interest", e.target.value)}
              className={cn(
                "mt-1.5 h-12 w-full rounded-xl border bg-cream/45 px-4 text-[14.5px] text-obsidian placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/20",
                errors.interest
                  ? "border-obsidian ring-1 ring-obsidian/40"
                  : "border-obsidian/16 focus:border-obsidian"
              )}
            />
            {errors.interest && (
              <p
                id="err_interest"
                className="mt-1.5 text-[12.5px] font-semibold text-obsidian"
              >
                {errors.interest}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="reason"
                className="block text-[13.5px] font-semibold text-obsidian"
              >
                Alasan ingin bergabung
              </label>
              <span className="text-[11.5px] tabular-nums text-muted">
                {fields.reason.trim().length}/{REGISTRATION_LIMITS.reasonMax}
              </span>
            </div>
            <textarea
              id="reason"
              name="reason"
              rows={4}
              required
              maxLength={REGISTRATION_LIMITS.reasonMax}
              placeholder="Ceritakan harapan Anda untuk belajar, berdiskusi, dan berkolaborasi bersama Anak Gemilang (minimal 10 karakter)."
              aria-invalid={Boolean(errors.reason)}
              aria-describedby={errors.reason ? "err_reason" : undefined}
              value={fields.reason}
              onChange={(e) => updateField("reason", e.target.value)}
              className={cn(
                "mt-1.5 min-h-[116px] w-full rounded-xl border bg-cream/45 px-4 py-3 text-[14.5px] text-obsidian placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/20",
                errors.reason
                  ? "border-obsidian ring-1 ring-obsidian/40"
                  : "border-obsidian/16 focus:border-obsidian"
              )}
            />
            {errors.reason && (
              <p
                id="err_reason"
                className="mt-1.5 text-[12.5px] font-semibold text-obsidian"
              >
                {errors.reason}
              </p>
            )}
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-obsidian/10 bg-cream-tint/70 p-4 text-[13.5px] leading-relaxed text-ink">
              <input
                id="agree_checkbox"
                type="checkbox"
                name="agree"
                checked={fields.agree}
                aria-invalid={Boolean(errors.agree)}
                aria-describedby={errors.agree ? "err_agree" : undefined}
                onChange={(e) => updateField("agree", e.target.checked)}
                className="mt-1 size-4 shrink-0 rounded accent-obsidian"
              />
              <span>
                Saya bersedia mengikuti etika kolaborasi komunitas Anak Gemilang
                dan mengirimkan data pendaftaran ini ke pengurus melalui
                WhatsApp resmi.
              </span>
            </label>
            {errors.agree && (
              <p
                id="err_agree"
                className="mt-1.5 text-[12.5px] font-semibold text-obsidian"
              >
                {errors.agree}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={cooldown}
            className="group inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-[14.5px] font-bold text-cream transition-colors duration-150 hover:bg-obsidian-hover disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
          >
            <span>
              {cooldown
                ? "Pesan pendaftaran disiapkan..."
                : `Kirim pengajuan ${
                    role === "pengurus" ? "pengurus" : "anggota"
                  } via WhatsApp`}
            </span>
            <ArrowRight
              className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          {/* Reliable Obsidian Delivery Card (direct anchor + clipboard fallback) */}
          {submission && (
            <div
              role="status"
              className="rounded-2xl bg-obsidian p-5 text-cream shadow-soft"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-cream"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] font-bold text-cream">
                    Data pendaftaran valid dan siap dikirim ke pengurus.
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-cream-muted">
                    Jika WhatsApp belum terbuka otomatis, klik tombol di bawah
                    atau salin format pesan lalu kirim ke 087844461289.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={submission.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-cream px-4.5 py-2 text-[13px] font-bold text-obsidian transition-colors hover:bg-cream-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                    >
                      <span>Buka WhatsApp Sekarang</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-cream/25 bg-obsidian-soft px-4 py-2 text-[13px] font-semibold text-cream transition-colors hover:border-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                    >
                      {copied ? (
                        <>
                          <Check className="size-3.5" aria-hidden="true" />
                          <span>Pesan Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden="true" />
                          <span>Salin Format Pesan</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <p className="text-center text-[12px] text-muted">
            Tidak perlu membuat password. Pengurus merespons pada jam
            operasional {siteContent.contact.hours}.
          </p>
        </div>
      </form>
    </div>
  );
}
