import { BASE } from "@/lib/base";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { CHURCH } from "@/lib/church";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: `${BASE}#welcome`, label: "Welcome" },
  { href: `${BASE}#times`, label: "Times" },
  { href: `${BASE}#sermons`, label: "Sermons" },
  { href: `${BASE}#visit`, label: "Visit" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href={BASE} className="flex min-w-0 items-center gap-2.5">
          <Logo className="size-9 shrink-0" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-semibold tracking-tight text-navy">
              Cornerstone
            </span>
            <span className="block truncate text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
              Baptist Church
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Page">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CHURCH.phoneHref}
            className={cn(
              buttonVariants({ variant: "primary", size: "sm" }),
              "hidden sm:inline-flex",
            )}
          >
            <Phone className="size-4" />
            Call
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg text-navy md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-line bg-cream px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex h-12 items-center text-base font-medium text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={CHURCH.phoneHref}
              className="flex h-12 items-center gap-2 text-base font-medium text-navy"
            >
              <Phone className="size-4" />
              {CHURCH.phoneDisplay}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
