import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_NAME,
  SITE_TAGLINE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NELSON_DISPLAY,
  WHATSAPP_NELSON_NAME,
  WHATSAPP_NELSON_URL,
  WHATSAPP_URL,
} from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-steel-raised py-10">
      <div className="container-reman flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold tracking-[0.16em] text-chalk uppercase">
            {SITE_NAME}
          </p>
          <p className="mt-2 max-w-md text-sm text-muted">{SITE_TAGLINE}</p>
        </div>

        <div className="flex flex-col gap-1 text-sm text-muted md:items-end">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-copper"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href={WHATSAPP_NELSON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-copper"
          >
            {WHATSAPP_NELSON_NAME} {WHATSAPP_NELSON_DISPLAY}
          </a>
          <a href={`tel:${PHONE_TEL}`} className="hover:text-copper">
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-copper">
            {EMAIL}
          </a>
          <p className="mt-4 text-xs text-faint">
            © {year} {SITE_NAME}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
