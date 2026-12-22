import { useEffect, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

const CONTACT_URL = "https://games.desiglo.com/contact";
const PUBLISHER = "Bassam Malik";

const CONTACT_EMAIL = "contact@desiglo.com";
const linkStyle =
  "font-medium text-(--ink) underline decoration-(--accent) underline-offset-4 [overflow-wrap:anywhere] hover:decoration-current";

function EmailLink() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className={linkStyle}>
      {CONTACT_EMAIL}
    </a>
  );
}

function ContactLink({
  children = "our contact form",
  deletion = false,
}: {
  children?: ReactNode;
  deletion?: boolean;
}) {
  return (
    <a
      href={deletion ? `${CONTACT_URL}#data-deletion` : CONTACT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={linkStyle}
    >
      {children}
      <ArrowUpRight className="ml-0.5 inline" size={14} aria-hidden="true" />
    </a>
  );
}

const sections = {
  playing: "1. Information used when you play",
  website: "2. Website and support",
  purchases: "3. Purchases",
  "use-sharing": "4. How we use and share information",
  "ad-choices": "5. Analytics and advertising choices",
  retention: "6. How long we keep information",
  rights: "7. Account deletion and privacy rights",
  children: "8. Children’s privacy",
  security: "9. Security and international processing",
  games: "10. Glass Blast privacy settings",
  changes: "11. Changes to this policy",
  contact: "12. Contact us",
};

function Contents() {
  return (
    <ol className="mt-4 space-y-2.5 text-sm">
      {Object.entries(sections).map(([id, title]) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="block py-1 text-(--muted) transition hover:text-(--ink) lg:py-0"
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Section({
  id,
  children,
}: {
  id: keyof typeof sections;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-(--line) pt-10">
      <h2 className="text-2xl font-semibold tracking-[-0.03em]">
        {sections[id]}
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
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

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
          Last updated <time dateTime="2026-12-22">22 December 2026</time>
        </p>

        <div className="mt-6 space-y-4 text-[1.0625rem] leading-8 text-(--muted)">
          <p>
            This policy explains how{" "}
            <strong className="text-(--ink)">{PUBLISHER}, operating as Desiglo Games</strong>,
            handles your information on games.desiglo.com and in our games
            that link to this policy, including Glass Blast: Block Puzzle.
          </p>
          <p>
            You can play Glass Blast without signing in with Google. When
            you’re online, the game can create a guest profile and post
            your scores to public leaderboards. Game analytics is optional
            and off by default in the public Android version.
          </p>
          <p>
            For privacy questions, email <EmailLink /> or use <ContactLink />.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-base">
            <a className={linkStyle} href="#account-deletion">
              Delete your account and data
            </a>
            <a className={linkStyle} href="#ad-choices">
              Manage analytics and ads
            </a>
          </div>
        </div>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        <nav aria-label="On this page">
          <details className="rounded-[1.25rem] border border-(--line) bg-(--surface) p-5 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold">
              On this page
            </summary>
            <Contents />
          </details>
          <div className="sticky top-28 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-[1.25rem] border border-(--line) bg-(--surface) p-5 lg:block">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-(--muted)">
              On this page
            </p>
            <Contents />
          </div>
        </nav>

        <div className="min-w-0 max-w-3xl space-y-12">
          <Section id="playing">
            <Sub title="Progress on your device">
              <p>
                Our games can store progress, scores, coins, rewards, unlocked
                items, sound settings and appearance choices on your device
                so you can continue playing. The online features below
                describe Glass Blast. Other games may offer different features.
              </p>
            </Sub>

            <Sub title="Guest profiles and public leaderboards">
              <p>
                When Glass Blast connects to our online service, it can
                automatically create a guest account through Supabase. We
                use an internal account ID and a public Player ID. Your
                device stores a session so the game can recognise you when
                you return. You can keep the default name and play without
                giving us your real name or email address.
              </p>
              <p>
                The game sends your display name, avatar and frame to
                Supabase. We check names for inappropriate content. Global
                and country leaderboards show other players your display
                name, avatar, frame, rank and best score. The leaderboard
                data also includes your public Player ID and any seasonal
                name colour. Choose a nickname that keeps personal details
                private.
                We don’t display your sign-in email on the leaderboard.
              </p>
              <p>
                We record a round ID, board size, score, duration and time
                for completed rounds to update best scores and avoid counting
                a round twice. Rounds played offline can sync when you
                reconnect. For country rankings, we may store a country code
                that our network provider estimates from your IP address.
              </p>
            </Sub>

            <Sub title="Optional Google sign-in and cloud saves">
              <p>
                If you choose Connect Google or Restore with Google, Google
                and Supabase help us link or retrieve your player profile.
                We may receive your Google account identifier, email
                address and basic profile information for sign-in and
                recovery. Google handles your password.
              </p>
              <p>
                A linked profile can save progress automatically to
                Supabase and restore it on another device. A save can include
                scores, settings, profile choices, coins, abilities, rewards,
                unlocked items, season progress and purchase flags. Your age
                choice, analytics preference, sign-in credentials and raw
                purchase tokens stay out of this gameplay save.
              </p>
            </Sub>

            <Sub title="Reviewer access checks">
              <p>
                When you submit a display name, the game also sends a
                hashed version of it to a separate Supabase service to check
                for authorised reviewer access. A hash can sometimes be
                matched to a guessed name. Ordinary profile syncing uses
                the display name itself. The service processes connection
                information to limit repeated attempts.
              </p>
              <p>
                For reviewers, the service checks the entered code and name
                hash. The game keeps a signed pass in session storage,
                rechecks it with the service and keeps reviewer progress
                separate. The game doesn’t save the code. Our access
                service doesn’t write submitted name hashes or codes to
                its database or application logs. Hosting providers may
                keep technical request logs.
              </p>
            </Sub>
          </Section>

          <Section id="website">
            <p>
              When you visit games.desiglo.com, our host may process your
              IP address, browser information, requested pages and access
              times to deliver and protect the site. The game analytics
              setting applies to the game. If we add optional website
              tracking, we’ll explain it and offer any required choices.
            </p>
            <p>
              When you email us or use <ContactLink />, we use the details
              you provide to respond, investigate issues and handle privacy
              requests. These can include your name, reply address, game,
              request type, message and any screenshots you send.
            </p>
            <p>
              Formspree processes form submissions and delivers them to our
              email provider. You can read{" "}
              <a className={linkStyle} href="https://formspree.io/legal/privacy-policy/">
                Formspree’s privacy policy
              </a>{" "}
              or email us directly at <EmailLink />.
            </p>
          </Section>

          <Section id="purchases">
            <p>
              Google Play handles payments for Glass Blast. We don’t
              receive your full payment card details. To check a purchase
              with Google Play, the game sends a product ID, purchase
              token and installation identifier to our verification
              service on Supabase. Your device may keep a token while a
              purchase is being completed or recovered.
            </p>
            <p>
              For shop purchases, we keep a receipt with hashed purchase
              and installation identifiers, the product ID and delivery
              status. For Blast Pass, we may also store a purchase token,
              order or checkout ID, player ID, season, payment status and
              a record of the benefits granted. We use these records to
              deliver items, restore eligible purchases, handle refunds
              and prevent fraud or duplicate rewards.
            </p>
          </Section>

          <Section id="use-sharing">
            <p>
              We use information to run the game, save progress, maintain
              rankings, deliver purchases, provide support, protect players
              and improve gameplay. The services involved depend on the
              features you use.
            </p>
            <List
              items={[
                "Supabase hosts authentication, player profiles, rankings, cloud saves, purchase verification and reviewer access services.",
                "Google provides sign-in, Google Play Billing, AdMob advertising and optional Google Analytics for Firebase.",
                "Our website host, Formspree and email providers help deliver the website and handle support requests.",
              ]}
            />
            <p>
              Some services receive information directly from your device.
              See{" "}
              <a className={linkStyle} href="https://policies.google.com/privacy">
                Google’s Privacy Policy
              </a>{" "}
              and{" "}
              <a className={linkStyle} href="https://supabase.com/privacy">
                Supabase’s Privacy Policy
              </a>{" "}
              for more information. We may also disclose information when
              required by law or reasonably necessary to protect people,
              investigate fraud or defend legal rights.
            </p>
          </Section>

          <Section id="ad-choices">
            <Sub title="Optional game analytics">
              <p>
                In the public Android version of Glass Blast, analytics
                stays off until a player who selected 18 or over enables
                it. You can change your choice at any time in{" "}
                <strong className="text-(--ink)">
                  Settings → Privacy Choices → Game analytics
                </strong>
                . The game remembers your choice on that device.
              </p>
              <p>
                When enabled, Google Analytics for Firebase receives screen
                views, round starts and endings, board size, scores, play
                time and details about rewards you claim. Google can also
                process session events, app and device information, an
                identifier for this app installation and approximate
                location inferred from your IP address.
              </p>
              <p>
                We use these reports to see how people play and improve
                the game. We leave names, email addresses, Player IDs,
                age choices and purchase tokens out of our custom game
                events. Read more about{" "}
                <a className={linkStyle} href="https://support.google.com/analytics/answer/11593727?hl=en">
                  data collected by the Firebase Analytics SDK
                </a>.
              </p>
              <p>
                Turning analytics off stops future collection on that
                device and resets local analytics data. It doesn’t erase
                information already sent to Google. Leaderboards, cloud
                saves, purchases and advertising work independently of
                this switch.
              </p>
            </Sub>

            <Sub title="Advertising and rewarded ads">
              <p>
                Glass Blast uses Google AdMob for banner ads and optional
                rewarded ads. The game shows the reward before you choose
                to watch. We request non-personalised ads with a General
                content rating for all players.
              </p>
              <p>
                To show and measure ads, diagnose problems and prevent
                fraud, Google may process your IP address, approximate
                location, app and device identifiers, and any available
                advertising identifier. Google can also process app launches,
                ad taps, video views and diagnostic data such as crash
                reports. What’s available depends on your device, region and
                privacy settings. See{" "}
                <a className={linkStyle} href="https://developers.google.com/admob/android/privacy/play-data-disclosure">
                  Google’s AdMob data disclosures
                </a>.
              </p>
              <p>
                Where required, the game asks for privacy choices before
                requesting ads. To review them, open{" "}
                <strong className="text-(--ink)">
                  Settings → Privacy Choices → Ad privacy choices
                </strong>
                . Google’s form depends on your region and age settings,
                and may be unavailable. Your device may also provide
                controls for its advertising identifier.
              </p>
            </Sub>
          </Section>

          <Section id="retention">
            <Sub title="Game and account data">
              <p>
                Local progress stays on your device until you reset or
                remove it. Clearing app storage or uninstalling the game
                normally removes local data. Device backups may restore
                it. If you play as a guest, you may lose access to your
                profile when you clear the app.
              </p>
              <p>
                Your online account, profile, round history, rankings and
                cloud saves can remain after you uninstall. We keep them
                while needed to run your account, maintain rankings and
                restore progress. You can{" "}
                <a className={linkStyle} href="#account-deletion">
                  request deletion
                </a>{" "}
                even if you no longer have the app.
              </p>
            </Sub>
            <Sub title="Support and purchases">
              <p>
                We delete routine support correspondence within 90 days
                after resolving the issue and deletion correspondence
                within 90 days after closing the request. This includes
                copies we control in email, Formspree and our database.
              </p>
              <p>
                We keep the minimum purchase records needed to deliver or
                restore items, prevent duplicate delivery and fraud, and
                meet legal obligations. We delete them when those needs
                end.
              </p>
            </Sub>
            <Sub title="Analytics, service logs and backups">
              <p>
                Retention of user and event data in Google Analytics
                depends on our property’s retention settings. Aggregated
                reports may last longer. Google Play, advertising services
                and hosting providers apply their own policies to the
                records they control. Copies in backups may remain until
                those backups expire.
              </p>
            </Sub>
            <Sub title="Reviewer checks">
              <p>
                Exiting reviewer mode or clearing session storage removes
                the reviewer pass. A change to the reviewer credentials
                invalidates the pass at the next check.
              </p>
              <p>
                To limit repeated attempts, the access service stores a
                hashed IP-based identifier, the minute of the check and
                an attempt count. Each new check clears records from
                earlier than the previous two minutes. They can remain
                longer if no further checks occur. Hosting logs follow a separate
                retention schedule.
              </p>
            </Sub>
          </Section>

          <Section id="rights">
            <div id="account-deletion" className="scroll-mt-28 rounded-[1.25rem] border border-(--line) bg-(--surface) p-5 sm:p-6">
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-(--ink)">
                How to delete your Glass Blast account and data
              </h3>
              <p className="mt-3">
                You can request deletion of a guest or Google-linked
                account without signing in or reinstalling the game. A
                parent or guardian can also request deletion for a child.
              </p>
              <ol className="mt-4 list-decimal space-y-3 pl-5">
                <li>
                  Email <EmailLink /> or open{" "}
                  <ContactLink deletion>our deletion request page</ContactLink>{" "}
                  and select “Data deletion request”. In the game, you
                  can reach the form through Settings → Contact us.
                </li>
                <li>
                  Name the game and tell us whether you want to delete
                  your entire account and associated data or only certain
                  records. Include a reply email and, if available, your
                  public Player ID from Profile → Player ID → Copy.
                </li>
                <li>
                  We may ask for limited information to verify the request.
                  Never send passwords, access codes, purchase tokens or
                  payment card details.
                </li>
              </ol>
              <p className="mt-4">
                We aim to complete verified requests within 30 days. If
                we need more time, we’ll explain why and give you an
                expected completion date.
              </p>
            </div>

            <Sub title="What happens to your information">
              <p>
                A full deletion request covers your game account, the link
                to Google, profile, leaderboard entries, scores, round
                history, cloud saves and other associated records we
                control. We’ll review any effect on purchase restoration
                with you. If we must keep specific records for security,
                fraud prevention or legal reasons, we’ll explain what we
                keep, why and for how long.
              </p>
              <p>
                Deleting your game account leaves your Google account and
                Google Play’s own order history intact. To remove data
                held only on your device, clear the game’s app storage.
                For data a provider controls independently, you may also
                need to use its privacy controls.
              </p>
            </Sub>

            <Sub title="Other privacy requests">
              <p>
                Depending on where you live, you may have the right to
                access, correct, copy or delete your personal information,
                restrict or object to its use, withdraw consent or complain
                to a data protection authority. To make a request, email{" "}
                <EmailLink /> or use <ContactLink />.
              </p>
            </Sub>
          </Section>

          <Section id="children">
            <p>
              Before requesting ads, Glass Blast asks you to select your
              age in years or choose “Prefer not to say”. The game saves
              only your age group or that preference on your device. If
              local storage is unavailable, the choice lasts for the
              current session. We don’t ask for your date of birth.
              The game uses the choice to set advertising protections
              and determine whether analytics is available.
            </p>
            <p>
              For players under 18, those who select “Prefer not to say”
              and those whose age is unknown, analytics stays off. The
              game requests child-directed and under-age-of-consent
              treatment from AdMob and skips the ad privacy form. Google
              may still process data to deliver ads and prevent fraud.
            </p>
            <p>
              Guest profiles, public rankings and name checks can still
              apply. Children should keep the default name or choose a
              nickname without personal details. Parents and guardians can
              use Google Play’s purchase controls and can{" "}
              <a className={linkStyle} href="#account-deletion">
                request deletion of a child’s data
              </a>{" "}
              or contact us with concerns. Please share only what we need
              to investigate.
            </p>
          </Section>

          <Section id="security">
            <p>
              We use safeguards to protect information, including session
              checks for account access and verification of purchases
              with Google Play. No method of transmission or storage
              is completely secure.
            </p>
            <p>
              Our service providers may process information outside your
              country. We use safeguards for international transfers where
              required by applicable law.
            </p>
          </Section>

          <Section id="games">
            <p>In Glass Blast on Android, you can use these controls.</p>
            <List
              items={[
                "Profile lets you change your public display name, avatar or frame and copy your Player ID.",
                "Settings → Save your progress lets you connect Google or restore a linked save.",
                "Settings → Privacy Choices contains Game analytics and Ad privacy choices, where available.",
                "Settings → Contact us opens support for account and data deletion requests.",
              ]}
            />
            <p>
              Glass Blast doesn’t request access to your contacts,
              microphone, photos or precise GPS location.
            </p>
          </Section>

          <Section id="changes">
            <p>
              We may update this policy as our games and services change.
              We’ll revise the date above and post the current version at{" "}
              <a className={linkStyle} href="https://games.desiglo.com/privacy">
                games.desiglo.com/privacy
              </a>. We’ll provide additional notice or ask for consent when
              required.
            </p>
          </Section>

          <Section id="contact">
            <p>Contact us about privacy, your account or a data request.</p>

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
                    Email
                  </dt>
                  <dd className="min-w-0"><EmailLink /></dd>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-(--ink)">
                    Deletion
                  </dt>
                  <dd className="min-w-0">
                    <ContactLink deletion>Request data deletion</ContactLink>
                  </dd>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-(--ink)">
                    Website
                  </dt>
                  <dd className="min-w-0">
                    <a
                      href="https://games.desiglo.com"
                      className={linkStyle}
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
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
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
