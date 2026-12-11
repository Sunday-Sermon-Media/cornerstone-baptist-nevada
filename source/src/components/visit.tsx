import { Mail, MapPin, Phone } from "lucide-react";
import { CHURCH, MAPS_URL } from "@/lib/church";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function Visit() {
  return (
    <section id="visit" className="scroll-mt-20 bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/70">
            Plan a visit
          </p>
          <h2 className="mt-3 font-display text-title text-cream">
            We will be glad you came.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg">
            Park in our church parking lot and come in through the front doors. Someone
            will meet you, help you find a seat, and point the way to Sunday
            School if you arrive at 9:30.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "cream", size: "lg" }))}
            >
              Get directions
            </a>
            <a
              href={CHURCH.phoneHref}
              className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
            >
              {CHURCH.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="grid gap-3">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-4 rounded-xl bg-navy-deep p-5 transition-colors hover:bg-navy-deep/80"
          >
            <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-cream/10 text-cream">
              <MapPin className="size-5" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-cream/60">
                Address
              </span>
              <span className="mt-1 block text-lg text-cream">
                {CHURCH.addressLine}
              </span>
              <span className="block text-cream/75">{CHURCH.cityLine}</span>
            </span>
          </a>
          <a
            href={CHURCH.phoneHref}
            className="flex items-start gap-4 rounded-xl bg-navy-deep p-5 transition-colors hover:bg-navy-deep/80"
          >
            <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-cream/10 text-cream">
              <Phone className="size-5" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-cream/60">
                Phone
              </span>
              <span className="mt-1 block text-lg text-cream">
                {CHURCH.phoneDisplay}
              </span>
            </span>
          </a>
          <a
            href={`mailto:${CHURCH.email}`}
            className="flex items-start gap-4 rounded-xl bg-navy-deep p-5 transition-colors hover:bg-navy-deep/80"
          >
            <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-cream/10 text-cream">
              <Mail className="size-5" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-cream/60">
                Email
              </span>
              <span className="mt-1 block break-all text-lg text-cream">
                {CHURCH.email}
              </span>
              <span className="block text-sm text-cream/70">
                {CHURCH.pastor}
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
