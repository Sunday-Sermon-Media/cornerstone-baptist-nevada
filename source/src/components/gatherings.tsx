import { BASE } from "@/lib/base";
import {
  BookOpen,
  Church,
  HeartHandshake,
  Heart,
  Users,
  Utensils,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getGatherings } from "@/lib/church";

const ICONS: Record<string, LucideIcon> = {
  "sunday-school": BookOpen,
  worship: Church,
  prayer: Heart,
  mens: Users,
  womens: Users,
  outreach: Utensils,
};

export function Gatherings() {
  const gatherings = getGatherings();

  return (
    <section id="times" className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">
              When we gather
            </p>
            <h2 className="mt-3 font-display text-title text-ink">
              Times for worship, prayer, and serving Nevada.
            </h2>
          </div>
          <p className="max-w-xl text-base text-muted sm:text-lg">
            Sunday morning is the heart of our week. We also meet to pray every
            Tuesday, study Scripture midweek, and serve at the food pantry on
            the second Saturday of each month.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {gatherings.map((item) => {
            const Icon = ICONS[item.id] ?? HeartHandshake;
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-xl bg-paper p-5 shadow-card sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-lg bg-navy text-cream">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-full bg-navy/8 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-navy">
                    {item.relative}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-ink">
                  {item.name}
                </h3>
                <p className="mt-1 text-lg font-semibold tabular-nums text-navy">
                  {item.timeLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-ink/80">
                  {item.cadence}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
                <p className="mt-4 text-sm text-ink">
                  Next · {item.nextLabel}
                </p>
              </article>
            );
          })}
        </div>

        <figure className="mt-12 overflow-hidden rounded-xl shadow-card">
          <img
            src={`${BASE}images/sign.jpg`}
            alt="The Cornerstone Baptist Church sign: Thankful to God for all things. Sunday School 9:30, worship 10:30 AM."
            className="photo max-h-[28rem] w-full object-cover object-center"
          />
        </figure>
      </div>
    </section>
  );
}
