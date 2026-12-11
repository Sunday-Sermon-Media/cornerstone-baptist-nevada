import { BASE } from "@/lib/base";
import { CHURCH } from "@/lib/church";

export function Welcome() {
  return (
    <section id="welcome" className="scroll-mt-20 bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">
            Welcome home
          </p>
          <h2 className="mt-3 font-display text-title text-ink">
            A church family in Nevada that belongs to Jesus.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p className="text-ink">
              Cornerstone Baptist Church is a Southern Baptist congregation in
              Nevada, Missouri. We love and serve Jesus as our Lord and Savior,
              and we would be glad to have you with us this week.
            </p>
            <p>
              Come as you are. Sunday School begins at 9:30 in the morning, and
              worship follows at 10:30. During the week we pray, open the Bible,
              and go out to serve our neighbors.
            </p>
            <p>
              {CHURCH.pastor} would be honored to meet you after the service,
              pray with you, or help you find a class.
            </p>
          </div>
        </div>

        <figure className="relative">
          <div className="overflow-hidden rounded-xl shadow-card">
            <img
              src={`${BASE}images/pastor.jpg`}
              alt="Pastor Rick Thompson standing by the pulpit with an open Bible."
              className="photo aspect-[4/5] w-full object-cover object-[center_18%]"
            />
          </div>
          <figcaption className="mt-4">
            <p className="font-display text-xl text-ink">{CHURCH.pastor}</p>
            <p className="text-sm text-muted">
              Preaching the Word · {CHURCH.city}
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
