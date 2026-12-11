import { BASE } from "@/lib/base";
import { ArrowDown, Clock } from "lucide-react";
import { CHURCH, getNextGathering } from "@/lib/church";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function Hero() {
  const next = getNextGathering();

  return (
    <section
      id="top"
      className="relative isolate min-h-[34rem] overflow-hidden bg-navy-deep text-cream sm:min-h-[40rem]"
    >
      <img
        src={`${BASE}images/sanctuary.jpg`}
        alt="The sanctuary of Cornerstone Baptist Church, with the pulpit, wooden cross, and stone wall."
        className="absolute inset-0 size-full object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy-deep/78 to-navy/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/30" />

      <div className="relative mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-end px-4 py-16 sm:min-h-[40rem] sm:px-6 sm:py-20">
        <div className="stagger-in max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-cream/75">
            {CHURCH.denomination} · {CHURCH.city}
          </p>
          <h1 className="mt-4 font-display text-display text-cream">
            Cornerstone
            <span className="mt-1 block font-display text-[0.42em] font-medium uppercase tracking-[0.18em] text-cream/85">
              Baptist Church
            </span>
          </h1>
          <p className="mt-6 max-w-md font-display text-xl italic leading-snug text-cream/90 sm:text-2xl">
            “{CHURCH.verse}”
            <span className="mt-2 block font-sans text-sm not-italic tracking-wide text-cream/70">
              {CHURCH.verseRef}
            </span>
          </p>

          <div className="mt-8 flex max-w-md items-start gap-3 rounded-xl bg-navy-deep/55 px-4 py-3.5 shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-cream)_16%,transparent)] backdrop-blur-sm">
            <Clock className="mt-0.5 size-5 shrink-0 text-cream/80" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/65">
                Next gathering · {next.relative}
              </p>
              <p className="mt-1 text-base font-medium text-cream">
                {next.name} · {next.timeLabel}
              </p>
              <p className="text-sm text-cream/70">{next.nextLabel}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#visit"
              className={cn(buttonVariants({ variant: "cream", size: "lg" }))}
            >
              Plan a visit
            </a>
            <a
              href="#times"
              className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
            >
              See gathering times
              <ArrowDown className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
