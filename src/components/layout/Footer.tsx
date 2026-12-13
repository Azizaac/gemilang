import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/content";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";
import { CurrentYear } from "@/components/ui/CurrentYear";

export function Footer() {
  const { brand, navigation, contact, footer } = siteContent;
  const { isConfigured, normalizedNumber } = getWhatsAppStatus(
    siteConfig.whatsappNumber
  );
  const waHref = getWhatsAppUrl(
    siteConfig.whatsappNumber,
    contact.whatsappDefaultMessage
  );

  return (
    <footer className="mt-auto border-t border-forest/15 bg-forest-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <a
              href="#beranda"
              aria-label="Anak Gemilang — Kembali ke atas"
              className="inline-flex items-center rounded-2xl bg-canvas px-4 py-2.5 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Image
                src={brand.logoFull.src}
                alt={brand.logoFull.alt}
                width={brand.logoFull.width}
                height={brand.logoFull.height}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="max-w-md text-sm leading-relaxed text-white/80">
              {footer.description}
            </p>
            <p className="text-xs leading-relaxed text-gold/90">{footer.note}</p>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
              Navigasi
            </h2>
            <ul className="space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    className="inline-block py-0.5 text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
              Kontak Terkonfirmasi
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <span className="text-white/60">WhatsApp: </span>
                {isConfigured ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    +{normalizedNumber}
                  </a>
                ) : (
                  <span className="text-white/70">Belum dikonfigurasi</span>
                )}
              </li>

              {contact.email && (
                <li>
                  <span className="text-white/60">Email: </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    {contact.email}
                  </a>
                </li>
              )}

              {contact.address && (
                <li>
                  <span className="text-white/60">Alamat: </span>
                  <span>{contact.address}</span>
                </li>
              )}

              {contact.socials.length > 0 && (
                <li className="pt-1">
                  <div className="flex flex-wrap gap-2">
                    {contact.socials.map((social) => (
                      <a
                        key={social.url}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-xs text-white/90 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold"
                      >
                        <span>{social.label}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {footer.copyrightOwner}. Seluruh hak cipta dilindungi.
          </p>
          <p>Website informasi pertanian — terintegrasi WhatsApp Click to Chat.</p>
        </div>
      </div>
    </footer>
  );
}
