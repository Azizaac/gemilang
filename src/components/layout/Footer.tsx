"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { CurrentYear } from "@/components/ui/CurrentYear";

function SocialIcon({
  platform,
}: {
  platform: "instagram" | "tiktok" | "facebook";
}) {
  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (platform === "tiktok") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  const { content } = useLanguage();
  const { brand, navigation, contact, about, footer, whatsapp, hero, header } =
    content;
  const waHref = getWhatsAppUrl(
    siteConfig.whatsappNumber,
    whatsapp.defaultMessage
  );

  return (
    <footer
      id="kontak"
      className="mt-auto border-t border-cream/12 bg-obsidian text-cream"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 pt-16 pb-10 md:px-10 md:pt-20 lg:px-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_1.15fr_0.95fr]">
          {/* Col 1: Brand & Primary CTA */}
          <div className="space-y-5">
            <Link
              href="/"
              aria-label={header.backToHomeAria}
              className="inline-flex w-fit items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              <span className="flex size-10 items-center justify-center overflow-hidden rounded-[10px] bg-white p-1.5">
                <Image
                  src={brand.logoSymbol.src}
                  alt={brand.logoSymbol.alt}
                  width={brand.logoSymbol.width}
                  height={brand.logoSymbol.height}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-extrabold tracking-[-0.02em] text-cream">
                  {brand.wordmarkTop}
                </span>
                <span className="mt-1 text-[9.5px] font-semibold tracking-[0.24em] text-cream-muted">
                  {brand.wordmarkBottom}
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-[14.5px] leading-relaxed text-cream-muted">
              {brand.shortDescription}
            </p>

            <Link
              href="/daftar"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-[13.5px] font-bold text-obsidian transition-colors duration-150 hover:bg-cream-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
            >
              <span>{footer.joinCta}</span>
              <ArrowUpRight
                className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-cream-muted">
              {footer.navTitle}
            </p>
            <nav aria-label={footer.navTitle} className="mt-4 flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  className="w-fit text-[14px] text-cream/80 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={about.companyProfile.href}
                download={about.companyProfile.fileName}
                className="inline-flex w-fit items-center gap-1.5 text-[14px] text-cream/80 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
              >
                <Download className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{footer.companyProfileLabel}</span>
              </a>
            </nav>
          </div>

          {/* Col 3: Tentang Kami / Kontak Resmi */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-cream-muted">
              {contact.sectionTitle}
            </p>
            <p className="mt-4 text-[15px] font-bold text-cream">
              {contact.brandName}
            </p>
            <ul className="mt-3 space-y-2.5 text-[14px] text-cream-muted">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-cream/75"
                  aria-hidden="true"
                />
                <span>
                  {contact.addressLabel}: {contact.address}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-cream/75"
                  aria-hidden="true"
                />
                <span>
                  {contact.hoursLabel}: {contact.hours}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-cream/75"
                  aria-hidden="true"
                />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  {contact.phoneLabel}: {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-cream/75"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Komunitas & Media Sosial */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-cream-muted">
              {footer.communityTitle}
            </p>
            <div className="mt-4 flex flex-col gap-3 text-[14px]">
              <Link
                href="/daftar?peran=anggota"
                className="w-fit text-cream/80 transition-colors hover:text-cream"
              >
                {footer.joinMemberLink}
              </Link>
              <Link
                href="/daftar?peran=pengurus"
                className="inline-flex w-fit items-center gap-2 text-cream/80 transition-colors hover:text-cream"
              >
                <span>{footer.joinCommitteeLink}</span>
                <span className="rounded-full border border-cream/25 px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-cream">
                  {hero.committeeBadge}
                </span>
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-cream/80 transition-colors hover:text-cream"
              >
                {footer.whatsappCommitteeLink}
              </a>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream-muted">
                {footer.socialTitle}
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {contact.socials.map((social) =>
                  social.href ? (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-cream/18 bg-obsidian-soft text-cream transition-colors duration-150 hover:border-cream hover:bg-cream hover:text-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                    >
                      <SocialIcon platform={social.platform} />
                    </a>
                  ) : (
                    <span
                      key={social.platform}
                      role="img"
                      aria-label={`${social.label} (${footer.socialPendingNote})`}
                      title={`${social.label} — ${footer.socialPendingNote}`}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-cream/18 bg-obsidian-soft text-cream-muted transition-colors duration-150 hover:border-cream/45 hover:text-cream"
                    >
                      <SocialIcon platform={social.platform} />
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Oversized Brand Lockup */}
        <div
          aria-hidden="true"
          className="mt-14 overflow-hidden border-t border-cream/12 pt-8 select-none"
        >
          <p className="text-center text-[clamp(2.6rem,11vw,8.75rem)] font-extrabold leading-[0.88] tracking-[-0.05em] text-cream/[0.08]">
            ANAK GEMILANG
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-cream/12 pt-6 text-xs text-cream-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {footer.copyrightOwner}. {footer.rightsReserved}
          </p>
          <p>{footer.builtNote}</p>
        </div>
      </div>
    </footer>
  );
}
