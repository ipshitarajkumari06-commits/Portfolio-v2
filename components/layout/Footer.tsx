import Link from "next/link";
import { contact } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-container flex-col gap-6 px-gutter py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <span className="font-sans text-[13px] uppercase tracking-[0.14em] text-muted">
            Ipshita Rajkumari
          </span>
          <span className="font-sans text-[12px] text-muted/80">
            Designed and built by Ipshita, with AI as a working tool.
          </span>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href={`mailto:${contact.email}`}
            className="-my-3 inline-block py-3 font-sans text-[13px] text-fg/70 transition-colors hover:text-fg"
          >
            {contact.email}
          </Link>
          <span className="whitespace-nowrap font-sans text-[13px] text-muted">&copy; {year}</span>
        </div>
      </div>
    </footer>
  );
}
