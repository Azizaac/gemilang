import Image from "next/image";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";
import { CurrentYear } from "@/components/ui/CurrentYear";

export function Footer() {
  const { brand, navigation, footer, whatsapp } = siteContent;
  const { isConfigured, normalizedNumber } = getWhatsAppStatus(
    siteConfig.whatsappNumber
  );
  const waHref = getWhatsAppUrl(
    siteConfig.whatsappNumber,
    whatsapp.defaultMessage
  );

  return (
    <footer className="mt-auto border-t border-forest/12 bg-cream pt-12 pb-24 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <a
              href="#beranda"
              aria-label="ANAK GEMILANG — Kembali ke atas"
              className="inline-flex w-fit items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <Image
                src={brand.logoFull.src}
                alt={brand.logoFull.alt}
                width={brand.logoFull.width}
                height={brand.logoFull.height}
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-muted">{footer.tagline}</p>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap gap-6">
            {navigation.map((item) => (
              <a
                key={item.sectionId}
                href={item.href}
                className="text-sm font-medium text-muted transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-forest/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {footer.copyrightOwner}.
          </p>
          <p>
            WhatsApp:{" "}
            {isConfigured ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-forest"
              >
                +{normalizedNumber}
              </a>
            ) : (
              <span>Segera hadir</span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
