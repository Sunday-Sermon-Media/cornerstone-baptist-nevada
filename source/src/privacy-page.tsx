import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { BASE, SITE_URL } from "@/lib/base";
import { CHURCH } from "@/lib/church";

export function PrivacyPage() {
  return (
    <div className="min-h-svh bg-paper">
      <a
        href="#policy"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cream focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to policy
      </a>
      <Header />
      <main>
        <section className="bg-navy text-cream">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/70">
              Privacy
            </p>
            <h1 className="mt-3 font-display text-title text-cream">
              Privacy Policy
            </h1>
            <p className="mt-4 text-base leading-relaxed text-cream/80">
              {CHURCH.name} · {CHURCH.city}
            </p>
          </div>
        </section>

        <article
          id="policy"
          className="scroll-mt-20 bg-paper"
        >
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <dl className="rounded-xl bg-cream p-5 shadow-card sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    Effective date
                  </dt>
                  <dd className="mt-1 text-base text-ink">September 14, 2026</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    Android package
                  </dt>
                  <dd className="mt-1 break-all text-base text-ink">
                    org.cornerstonebaptist.nevada
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    Website / app
                  </dt>
                  <dd className="mt-1 break-all text-base text-ink">
                    <a
                      href={SITE_URL}
                      className="text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
                    >
                      {SITE_URL}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-12 space-y-10 text-base leading-relaxed text-muted sm:text-lg">
              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Who we are
                </h2>
                <p className="mt-3">
                  Cornerstone Baptist Church (“we,” “us”) operates a public
                  church website and a mobile app that displays that same
                  website (a Trusted Web Activity / WebView wrapper). Contact:{" "}
                  {CHURCH.pastor} ·{" "}
                  <a
                    href={CHURCH.phoneHref}
                    className="text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
                  >
                    {CHURCH.phoneDisplay}
                  </a>{" "}
                  · {CHURCH.addressLine}, {CHURCH.cityLine}.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  What this app and site are
                </h2>
                <p className="mt-3">
                  The Android app loads our public HTTPS website. It does{" "}
                  <strong className="font-semibold text-ink">not</strong> create
                  user accounts, and it is not a social network or marketplace.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Information we collect
                </h2>

                <h3 className="mt-6 font-display text-xl text-ink">
                  Information you choose to share
                </h3>
                <p className="mt-2">
                  If you call, email, or otherwise contact the church using
                  phone numbers or email addresses shown on the site, that
                  communication is handled the same way as contacting us outside
                  the app.
                </p>

                <h3 className="mt-6 font-display text-xl text-ink">
                  Automatically collected technical information
                </h3>
                <p className="mt-2">
                  Like most websites, our hosting and CDN providers (currently
                  including GitHub Pages and its content delivery network) may process standard technical data such as IP
                  address, device/browser type, approximate location derived
                  from IP, and request logs, to operate, secure, and
                  troubleshoot the service. We do not use the app to run a
                  separate analytics or advertising SDK of our own.
                </p>

                <h3 className="mt-6 font-display text-xl text-ink">
                  Information we do not collect through the app
                </h3>
                <p className="mt-2">
                  We do not ask you to create a password-protected account in
                  this app. We do not sell personal information. We do not use
                  the app to collect precise GPS location, contacts, photos, or
                  microphone/camera data for our own features (the WebView may
                  offer a system file picker only if a page requests a file; our
                  public site does not require uploads for normal browsing).
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  How we use information
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-navy">
                  <li>To operate and secure the website and app</li>
                  <li>To respond when you contact us</li>
                  <li>To comply with law when required</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Sharing
                </h2>
                <p className="mt-3">
                  We do not sell personal information. Service providers that
                  host or deliver the website (for example CDN/hosting) may
                  process technical data as needed to provide those services.
                  Google Play may receive information according to Google’s
                  policies when you install or use the app from Play.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Children
                </h2>
                <p className="mt-3">
                  The site and app share general church information suitable for
                  families. We do not knowingly collect personal information
                  from children for accounts or profiles through this app.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Data retention
                </h2>
                <p className="mt-3">
                  Technical logs retained by hosting/CDN providers follow those
                  providers’ practices. Messages you send us by email or phone
                  are retained as needed for ministry and administration.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Your choices
                </h2>
                <p className="mt-3">
                  You can browse without creating an account. You can uninstall
                  the app at any time. For browser/cookie controls, use your
                  device or browser settings.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Changes
                </h2>
                <p className="mt-3">
                  We may update this policy. The effective date above will
                  change when we do. Continued use of the site or app after an
                  update means you accept the revised policy.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Contact
                </h2>
                <p className="mt-3">
                  Questions about privacy: contact the church at the phone
                  number or address above, or via the contact details listed on{" "}
                  <a
                    href={SITE_URL}
                    className="text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
                  >
                    {SITE_URL}
                  </a>
                  .
                </p>
              </section>
            </div>

            <p className="mt-12">
              <a
                href={BASE}
                className="text-sm font-semibold uppercase tracking-[0.16em] text-navy hover:underline"
              >
                Back to home
              </a>
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
