import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MailtoLink } from "@/components/mailto-link";

type SiteFooterProps = {
  logo?: ReactNode;
  note?: string;
  email?: string;
  /** Solo si el footer flota sobre el contenido: ahi va vidrio. */
  glass?: boolean;
};

export function SiteFooter({ logo, note, email, glass = false }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-8",
        glass ? "glass-chrome rounded-[16px]" : "border-t border-white/10 bg-transparent",
      )}
    >
      <div>{logo}</div>
      <div className="flex flex-col items-end gap-1 text-sm text-muted">
        {note ? <p>{note}</p> : null}
        {email ? <MailtoLink email={email} /> : null}
      </div>
    </footer>
  );
}
