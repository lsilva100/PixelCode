import Image from "next/image";
import { contacts } from "@/content/portfolio";
import { DevOnly } from "./Pending";

const linkClass =
  "inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ink/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
    </svg>
  );
}

/** Aviso no `npm run dev` para contato ainda não preenchido (some no site publicado) */
function MissingContact({ label, field }: { label: string; field: string }) {
  return (
    <DevOnly>
      <span className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink/40 px-6 py-3 font-pixel text-xs uppercase text-ink/70">
        {label}: preencher contacts.{field}
      </span>
    </DevOnly>
  );
}

export function ContactLinks() {
  const { email, whatsapp, whatsappMessage, instagram } = contacts;

  return (
    <div className="flex flex-wrap gap-3">
      {whatsapp ? (
        <a
          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
            whatsappMessage,
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <ChatIcon />
          WhatsApp
        </a>
      ) : (
        <MissingContact label="WhatsApp" field="whatsapp" />
      )}

      {email ? (
        <a href={`mailto:${email}`} className={linkClass}>
          <MailIcon />
          {email}
        </a>
      ) : (
        <MissingContact label="E-mail" field="email" />
      )}

      <a
        href={instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <Image src="/instagram.svg" alt="" width={20} height={20} />
        {instagram.handle}
      </a>
    </div>
  );
}
