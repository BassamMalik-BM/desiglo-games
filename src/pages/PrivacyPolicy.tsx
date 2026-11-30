import { useEffect, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

const CONTACT_URL = "https://games.desiglo.com/contact";
const PUBLISHER = "Bassam Malik";

function ContactLink({
  children = "our contact form",
}: {
  children?: ReactNode;
}) {
  return (
    <a
      href={CONTACT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 font-medium text-(--accent) underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-t border-(--line) pt-10"
    >
      <h2 className="text-2xl font-semibold tracking-[-0.03em]">
        {title}
      </h2>
      <div className="mt-5 space-y-4 leading-7 text-(--muted)">
        {children}
      </div>
    </section>
  );
}

function Sub({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="pt-2">
      <h3 className="text-lg font-semibold tracking-[-0.02em] text-(--ink)">
        {title}
      </h3>
      <div className="mt-3 space-y-4">{children}</div>
    </div>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-2.75 h-1.5 w-1.5 shrink-0 rounded-sm bg-(--accent)"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const toc = [
  ["playing", "1. Information used when you play"],
  ["website", "2. Our website"],
  ["purchases", "3. Purchases"],
  ["use-sharing", "4. How information is used and shared"],
  ["ad-choices", "5. Advertising choices"],
  ["retention", "6. How long information is kept"],
  ["rights", "7. Your privacy rights"],
  ["children", "8. Children's privacy"],
  ["security", "9. Security and international processing"],
  ["games", "10. Game-specific information"],
  ["changes", "11. Changes to this policy"],
  ["contact", "12. Contact us"],
];

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy - Desiglo Games";
  }, []);

  return (
    <article className="g-container py-16 md:py-24">
      <header className="max-w-3xl">
        <span className="eyebrow">Legal</span>

        <h1 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-none tracking-tighter">
          Privacy <span className="text-gradient">Policy</span>
        </h1>

        <p className="mt-4 text-sm text-(--muted)">
          Last updated: 1 December 2026
        </p>

        <div className="mt-6 space-y-4 text-[1.0625rem] leading-8 text-(--muted)">
          <p>
            Welcome to Desiglo Games. We make games for you to enjoy, and
            we want you to understand what happens to your information
            while you play.
          </p>

          <p>
            This policy explains how{" "}
            <strong className="text-(--ink)">
              {PUBLISHER}, operating as Desiglo Games
            </strong>
            , handles information through our games that link to this
            policy and our website,{" "}
            <strong className="text-(--ink)">games.desiglo.com</strong>.
          </p>

          <p>
            Different games may offer different features. A feature
            described here only applies when it is available in the game
            you use. If a game handles information differently, we will
            explain those differences in the game-specific section below
            or provide a separate notice.
          </p>

          <p>
            For privacy questions or requests, please reach us through{" "}
            <ContactLink />.
          </p>
        </div>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[260px_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28 rounded-[1.25rem] border border-(--line) bg-(--surface) p-5">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-(--muted)">
              On this page
            </p>

            <ol className="mt-4 space-y-2.5 text-sm">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-(--muted) transition hover:text-(--ink)"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl space-y-12">
          <Section id="playing" title="1. Information used when you play">
            <Sub title="Game progress and preferences">
              <p>
                Our games may save information such as your scores,
                progress, coins, unlocked items, selected themes, sound
                settings, and reward history on your device. This helps
                the game remember where you left off.
              </p>

              <p>
                For games that save progress locally, we do not receive
                that progress simply because you play. Your device's
                backup settings may also affect whether saved information
                is backed up or restored.
              </p>
            </Sub>

            <Sub title="Optional profile names and reviewer access">
              <p>
                Glass Blast lets you choose an optional display name. You
                can keep the default name and play without entering your
                real name. Your saved display name, avatar, and frame are
                stored on your device; this does not create an online
                account or a public player directory.
              </p>

              <p>
                When you save a non-empty display name, the game sends a
                hashed version of that name to our Supabase-hosted access
                service to check whether it matches an authorized reviewer
                name. The name itself is not sent in plain text in this
                check. Hashing does not necessarily make information
                anonymous, particularly when a name can be guessed. The
                service also processes the connection's IP address and
                uses a hashed IP-based identifier, a time bucket, and an
                attempt count to limit repeated requests and prevent abuse.
              </p>

              <p>
                If reviewer access is requested, the service receives the
                name hash and the access code entered to verify permission.
                After successful verification, the game stores a signed
                access pass in session storage on the device and sends it
                to the service when revalidating access. The game does not
                save the entered access code. Reviewer progress is kept
                separate from normal player progress.
              </p>

              <p>
                Our access-service code does not write submitted name
                hashes or entered codes to its database or application
                logs. Hosting infrastructure may process technical request
                information for delivery, security, and troubleshooting.
                Reviewer access is optional and is not needed for normal
                gameplay.
              </p>
            </Sub>

            <Sub title="Advertising information">
              <p>
                Games supported by advertising use services such as{" "}
                <strong className="text-(--ink)">Google AdMob</strong>{" "}
                to display ads, including optional rewarded ads.
              </p>

              <p>Google's advertising software may collect and process:</p>

              <List
                items={[
                  "Your IP address, which can indicate your approximate location.",
                  "Device and advertising identifiers.",
                  "Information about interactions with the app and ads, such as launches, taps, and video views.",
                  "Diagnostic information, such as crashes and performance problems.",
                ]}
              />

              <p>
                This information helps provide and measure advertising,
                operate the advertising service, and detect fraud. The
                information processed can depend on your device settings,
                privacy choices, location, and the advertising
                configuration.
              </p>

              <p>
                You can learn more in{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-(--accent) underline-offset-4 hover:underline"
                >
                  Google's Privacy Policy
                </a>
                .
              </p>
            </Sub>

            <Sub title="Information you send us">
              <p>
                If you contact us, we receive the information you choose
                to share, such as your email address, message, and any
                screenshots or troubleshooting details.
              </p>

              <p>
                We use this information to respond, investigate problems,
                and provide support. Please avoid sending passwords,
                payment card details, or other information that is not
                needed for your request.
              </p>

              <p>
                Our game support and privacy request form uses Formspree
                to process submissions and deliver them to us.
                Information you submit, including your email address,
                message, request type, selected game, and optional name,
                is processed by Formspree for this purpose. Please see{" "}
                <a
                  href="https://formspree.io/legal/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-(--accent) underline underline-offset-4"
                >
                  Formspree's Privacy Policy
                </a>{" "}
                for information about its handling of data.
              </p>
            </Sub>
          </Section>

          <Section id="website" title="2. Our website">
            <p>
              When you visit games.desiglo.com, the hosting service may
              process technical information needed to deliver and protect
              the website, such as your IP address, browser information,
              requested pages, and access times.
            </p>

            <p>
              If we introduce optional analytics or other tracking tools,
              we will explain them in this policy and provide any required
              choices before using them.
            </p>

            <p>
              Links to other websites take you to services with their own
              privacy policies.
            </p>
          </Section>

          <Section id="purchases" title="3. Purchases">
            <p>
              Where a game offers purchases through an app store, that
              store processes your payment under its own terms and
              privacy policy.
            </p>

            <p>
              We do not receive your full payment card details. The game
              or our purchase service may receive transaction information,
              such as a product identifier, purchase status, or purchase
              token, to provide an item, restore a purchase, or prevent
              fraud.
            </p>

            <p>
              Glass Blast uses Google Play Billing and a
              purchase-verification service hosted on Supabase. The game
              sends the product identifier, purchase token, and an
              installation-specific identifier to this service to check
              the purchase with Google Play, deliver or restore items,
              and prevent duplicate rewards. The service keeps a receipt
              record containing hashed purchase and installation
              identifiers, the product identifier, and completion status.
              Purchase tokens are also stored locally while a purchase
              needs to be completed or recovered.
            </p>

            <p>
              This section does not mean every Desiglo game offers
              purchases.
            </p>
          </Section>

          <Section
            id="use-sharing"
            title="4. How information is used and shared"
          >
            <p>We use information relevant to the features you use to:</p>

            <List
              items={[
                "Save game progress and preferences.",
                "Provide ads and award earned in-game rewards.",
                "Process or restore supported purchases.",
                "Check authorized reviewer access and protect that service against repeated or abusive requests.",
                "Respond to support and privacy requests.",
                "Diagnose problems and protect our services against misuse.",
                "Meet applicable legal obligations.",
              ]}
            />

            <p>
              Information may be processed by service providers that
              support these functions, including advertising providers,
              app stores, backend hosting providers such as Supabase,
              website hosting providers, form-processing
              providers such as Formspree, and email providers.
            </p>

            <p>
              Advertising software can send information directly from
              your device to its provider. This may happen even when we
              do not hold a copy ourselves.
            </p>

            <p>
              We may also disclose information when required by law or
              reasonably necessary to protect people, investigate fraud,
              or defend legal rights.
            </p>
          </Section>

          <Section id="ad-choices" title="5. Advertising choices">
            <p>
              Where required, we ask for your privacy choices before
              requesting ads.
            </p>

            <p>
              If available in your game, you can reopen{" "}
              <strong className="text-(--ink)">Ad privacy choices</strong>{" "}
              in Settings to review or change those choices. You can
              also use your device's privacy settings to manage its
              advertising identifier.
            </p>

            <p>
              Choosing non-personalized ads does not necessarily stop all
              information processing. Some information may still be used
              to deliver ads, measure performance, or prevent fraud.
            </p>

            <p>
              Ad privacy forms vary by region and age settings. If no
              form appears, it may not be available for your region or
              applicable to your current settings, or the service may be
              temporarily unavailable.
            </p>

            <p>
              Rewarded ads are optional. The game explains the reward
              before you choose to watch.
            </p>
          </Section>

          <Section id="retention" title="6. How long information is kept">
            <p>
              Locally saved progress remains on your device until it is
              reset or removed. Clearing app storage or uninstalling the
              game normally removes local saves, although device backups
              may retain or restore them.
            </p>

            <p>
              We keep support correspondence only as long as reasonably
              needed to resolve requests, maintain necessary records, and
              meet legal obligations.
            </p>

            <p>
              Purchase-verification records are kept as needed to provide
              purchased items, restore eligible purchases, prevent
              duplicate delivery and fraud, and meet applicable
              obligations. Uninstalling the game does not automatically
              remove these server-side records. You can contact us to
              request deletion; some records may need to be retained for
              these purposes.
            </p>

            <p>
              Profile names remain on the device until changed or removed
              with the app's local data. Reviewer passes are held in session
              storage and are removed when you use Exit in reviewer mode
              or when that session storage is cleared. A pass is also
              rejected on revalidation if the reviewer credentials have
              changed.
            </p>

            <p>
              The access service stores rate-limit records containing a
              hashed IP-based identifier, a minute bucket, and an attempt
              count. When a new rate-limit check runs, records whose minute
              bucket is more than two minutes behind the current minute
              bucket are deleted. Cleanup is triggered by requests rather
              than a timer, so records can remain longer when no further
              checks occur. This cleanup does not delete separate hosting
              logs, which are subject to the hosting provider's retention
              settings and policies.
            </p>

            <p>
              Advertising providers, app stores, and other independent
              services keep information according to their own policies.
              Removing a game does not automatically delete information
              already held by those services.
            </p>
          </Section>

          <Section id="rights" title="7. Your privacy rights">
            <p>
              Depending on where you live, you may have rights to access,
              correct, delete, or receive a copy of personal information,
              restrict or object to certain uses, or withdraw consent.
            </p>

            <p>
              To make a request, contact us through <ContactLink />. Tell
              us which game your request concerns. We may ask for limited
              information to verify your request and protect your
              privacy.
            </p>

            <p>
              If information exists only on your device, we may be unable
              to access it remotely. We can explain how to remove it
              yourself. For information held independently by Google or
              your app store, you may also need to use that provider's
              privacy controls.
            </p>

            <p>
              Where applicable, you can raise a concern with your local
              data protection authority.
            </p>
          </Section>

          <Section id="children" title="8. Children's privacy">
            <p>
              Glass Blast offers an age-group selection before requesting
              ads. It asks for an age band, not a date of birth. The
              selected age band is stored on the device and is used to
              choose the advertising protections sent to Google. If
              device storage is unavailable, the choice is kept for the
              current session.
            </p>

            <p>
              In the current version, players who select an age group
              under 18, choose "Prefer not to say", or whose age is
              unknown receive the protected advertising configuration.
              The game requests child-directed and under-age-of-consent
              treatment from Google AdMob and requests ads with Google's
              General content rating. The game requests non-personalized
              ads for all players.
            </p>

            <p>
              These settings do not mean that advertising involves no
              data processing. Google may still process information
              needed to deliver ads, maintain security, and prevent
              fraud, as described in the advertising section above. Ad
              privacy forms are not shown in the game's protected-age
              mode; their availability for other players also depends
              on Google's consent requirements and the player's region.
            </p>

            <p>
              Glass Blast does not require a player account, real name,
              email address, or date of birth to play. The profile name is
              optional; children can keep the default name or use a nickname
              that does not identify them. Saving a non-empty profile name
              involves the access-service processing described in Section
              1, including for children. Purchases are handled by Google Play.
              Parents and guardians can use Google Play's purchase
              authentication and parental controls to manage purchases.
            </p>

            <p>
              If a parent or guardian believes a child has provided
              personal information to us inappropriately, please contact
              us through <ContactLink /> so we can investigate and take
              appropriate action, including deletion where appropriate.
              Please do not include unnecessary information about the
              child.
            </p>

            <p>
              A game's content rating is separate from its privacy
              settings. Other Desiglo games may have different audiences;
              their applicable privacy information will describe their
              own practices.
            </p>
          </Section>

          <Section
            id="security"
            title="9. Security and international processing"
          >
            <p>
              We use reasonable safeguards appropriate to the information
              we handle. No method of storage or transmission is
              completely secure.
            </p>

            <p>
              Our service providers may process information in countries
              other than your own. Where applicable law requires
              safeguards for international transfers, those safeguards
              must be in place.
            </p>
          </Section>

          <Section id="games" title="10. Game-specific information">
            <Sub title="Glass Blast: Block Puzzle">
              <List
                items={[
                  "Game progress, scores, coins, customization choices, and gameplay preferences are saved locally on your device.",
                  "You do not need a Desiglo account to play.",
                  "Optional display names, avatars, and frames are stored locally. Saving a non-empty display name sends a name hash to a Supabase-hosted access service, which also processes connection information for security and rate limiting.",
                  "Authorized reviewer access uses a signed pass held in session storage and checked by the access service; it does not create a normal player account.",
                  "An age-group choice is stored locally to select advertising protections; no date of birth is requested.",
                  "Google Play processes payments, and a Supabase-hosted service verifies purchases and records delivery status.",
                  "The game uses Google AdMob for banner and optional rewarded advertising.",
                  "Advertising software may process the information described in the advertising section above.",
                  "The game does not request access to your contacts, microphone, photos, or precise GPS location.",
                ]}
              />
            </Sub>

            <p>
              We will add information for other games here when their
              features or data practices need further explanation.
            </p>
          </Section>

          <Section id="changes" title="11. Changes to this policy">
            <p>
              We may update this policy when our games, services, or
              privacy practices change. The latest version will remain
              available at{" "}
              <strong className="break-words text-(--ink)">
                https://games.desiglo.com/privacy
              </strong>
              .
            </p>

            <p>
              We will update the date at the top and provide additional
              notice or request consent when required. Updating this
              page does not replace any consent required for a new use
              of information.
            </p>
          </Section>

          <Section id="contact" title="12. Contact us">
            <p>For privacy questions, concerns, or requests:</p>

            <div className="rounded-[1.25rem] border border-(--line) bg-(--surface) p-6">
              <dl className="space-y-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-(--ink)">
                    Operator
                  </dt>
                  <dd>{PUBLISHER}, operating as Desiglo Games</dd>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-(--ink)">
                    Contact
                  </dt>
                  <dd>
                    <ContactLink>Desiglo Games contact form</ContactLink>
                  </dd>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-(--ink)">
                    Website
                  </dt>
                  <dd className="min-w-0">
                    <a
                      href="https://games.desiglo.com"
                      className="break-words text-(--accent) underline-offset-4 hover:underline"
                    >
                      https://games.desiglo.com
                    </a>
                  </dd>
                </div>
              </dl>

              <a
                href={CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-(--accent) px-6 py-3 text-sm font-semibold text-white transition hover:bg-(--accent-hover)"
              >
                Open the contact form
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Section>
        </div>
      </div>
    </article>
  );
}
