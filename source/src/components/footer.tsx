import { BASE } from "@/lib/base";
import { CHURCH } from "@/lib/church";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <Logo className="size-10" inverse />
          <div>
            <p className="font-display text-xl">{CHURCH.name}</p>
            <p className="text-sm text-cream/65">
              {CHURCH.addressLine} · {CHURCH.cityLine}
            </p>
          </div>
        </div>
        <div className="flex max-w-sm flex-col gap-3">
          <p className="text-sm leading-relaxed text-cream/70">
            Southern Baptist. We love and serve Jesus as our Lord and Savior.
            Sunday School 9:30 AM · Worship 10:30 AM.
          </p>
          <a
            href={`${BASE}privacy/`}
            className="self-start text-sm font-medium text-cream/85 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream"
          >
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
