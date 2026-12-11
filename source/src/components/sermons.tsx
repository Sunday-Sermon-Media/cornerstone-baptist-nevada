import { ExternalLink } from "lucide-react";
import { formatServiceDate } from "@/lib/church";
import type { Sermon } from "@/lib/sermons";

const MORE_LINKS = [
  { href: "https://www.facebook.com/CBCNMO", label: "Facebook" },
  { href: "https://www.tiktok.com/@cornerstonebabtis0", label: "TikTok" },
];

function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return parsed.pathname.slice(1).split("/")[0] || "";
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.pathname === "/watch") return parsed.searchParams.get("v") ?? "";
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live") {
        return parts[1] ?? "";
      }
    }
  } catch {
    return "";
  }
  return "";
}

export function Sermons({ sermons }: { sermons: Sermon[] }) {
  return (
    <section id="sermons" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">
              The Word preached
            </p>
            <h2 className="mt-3 font-display text-title text-ink">
              Weekly sermons
            </h2>
            <p className="mt-3 text-base text-muted sm:text-lg">
              Notes and links from Sunday worship, posted here so anyone who
              missed a service can still sit with the message.
            </p>
          </div>
        </div>

        {sermons.length === 0 ? (
          <div className="mt-10 rounded-xl bg-cream px-6 py-14 text-center shadow-card">
            <p className="font-display text-2xl text-ink">
              The next message will appear here.
            </p>
            <p className="mx-auto mt-2 max-w-md text-muted">
              Check back after Sunday worship.
            </p>
          </div>
        ) : (
          <ol className="mt-10 space-y-4">
            {sermons.map((sermon, index) => (
              <li
                key={sermon.id}
                className="rounded-xl bg-cream p-5 shadow-card sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    {index === 0 ? "Latest" : formatServiceDate(sermon.serviceDate)}
                  </p>
                  <p className="text-sm text-muted">
                    {index === 0
                      ? formatServiceDate(sermon.serviceDate)
                      : sermon.preacher}
                  </p>
                </div>
                <h3 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
                  {sermon.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-ink/80">
                  {sermon.scripture ? `${sermon.scripture} · ` : null}
                  {sermon.preacher}
                </p>
                {sermon.notes ? (
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
                    {sermon.notes}
                  </p>
                ) : null}
                {youtubeId(sermon.mediaUrl) ? (
                  <div className="mt-5 overflow-hidden rounded-xl bg-navy shadow-card">
                    <div className="aspect-video">
                      <iframe
                        className="h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${youtubeId(sermon.mediaUrl)}`}
                        title={`${sermon.title} — ${sermon.preacher}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                  </div>
                ) : null}
                {sermon.mediaUrl || sermon.facebookUrl ? (
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {sermon.mediaUrl ? (
                      <a
                        href={sermon.mediaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-11 items-center gap-2 text-sm font-medium text-navy hover:underline"
                      >
                        Watch on YouTube
                        <ExternalLink className="size-4" />
                      </a>
                    ) : null}
                    {sermon.facebookUrl ? (
                      <a
                        href={sermon.facebookUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-11 items-center gap-2 text-sm font-medium text-navy hover:underline"
                      >
                        Also on Facebook
                        <ExternalLink className="size-4" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
                {sermon.shorts.length > 0 ? (
                  <div className="mt-8 border-t border-line pt-6">
                    <h4 className="font-display text-2xl text-ink">Sermon shorts</h4>
                    <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {sermon.shorts.map((short) => {
                        const id = youtubeId(short.url);
                        return (
                          <li key={short.id}>
                            <a
                              href={short.url}
                              target="_blank"
                              rel="noreferrer"
                              className="group block overflow-hidden rounded-xl bg-paper shadow-card"
                            >
                              <span className="relative block aspect-[9/16] overflow-hidden bg-navy">
                                {id ? (
                                  <img
                                    src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                                    alt=""
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                  />
                                ) : null}
                              </span>
                              <span className="block px-3 py-3 text-sm font-medium leading-snug text-ink group-hover:text-navy">
                                {short.title}
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                    <p className="mt-5 text-sm text-muted">
                      More on{" "}
                      {MORE_LINKS.map((link, i) => (
                        <span key={link.href}>
                          {i > 0 ? " / " : null}
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-navy hover:underline"
                          >
                            {link.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
