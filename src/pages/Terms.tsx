import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const CONTACT_URL = "https://games.desiglo.com/contact";
const PUBLISHER = "Bassam Malik";

const CONTACT_EMAIL = "contact@desiglo.com";
const linkStyle =
  "font-medium text-(--ink) underline decoration-(--accent) underline-offset-4 wrap-anywhere hover:decoration-current";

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
  "who-can-play": "1. Who can play",
  using: "2. Using our games fairly",
  progress: "3. Profiles, scores and saved progress",
  "virtual-items": "4. Virtual items, Glass Road and Blast Pass",
  purchases: "5. Purchases, restoration and refunds",
  ads: "6. Advertising and optional rewards",
  content: "7. Content and gameplay recordings",
  updates: "8. Updates and availability",
  enforcement: "9. Fair enforcement",
  privacy: "10. Privacy and account deletion",
  responsibility: "11. Our responsibilities",
  law: "12. Applicable law and disputes",
  changes: "13. Changes to these terms",
  contact: "14. Contact us",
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

export default function Terms() {
  useEffect(() => {
    document.title = "Terms and Conditions - Desiglo Games";
  }, []);

  return (
    <article className="g-container py-16 md:py-24">
      <header className="max-w-3xl">
        <span className="eyebrow">Legal</span>
        <h1 className="mt-5 text-[clamp(2.15rem,5vw,4rem)] font-semibold leading-none tracking-tighter">
          Terms and <span className="text-gradient">Conditions</span>
        </h1>
        <p className="mt-4 text-sm text-(--muted)">
          Last updated <time dateTime="2026-12-28">28 December 2026</time>
        </p>

        <div className="mt-6 space-y-4 text-[1.0625rem] leading-8 text-(--muted)">
          <p>
            <strong className="text-(--ink)">{PUBLISHER}, operating as Desiglo Games</strong>,
            provides games.desiglo.com and the games that link to these
            terms, including Glass Blast: Block Puzzle.
          </p>
          <p>
            Please read these terms before using our website or games.
            If you don’t agree, please don’t use these services. Each
            feature described below applies only where we offer it.
            You keep all rights that consumer law guarantees you.
          </p>
          <p>
            For help, email <EmailLink /> or use <ContactLink />.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-base">
            <a className={linkStyle} href="#virtual-items">
              Glass Road and Blast Pass
            </a>
            <a className={linkStyle} href="#purchases">
              Purchases and refunds
            </a>
            <a className={linkStyle} href="#privacy">
              Account deletion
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
          <Section id="who-can-play">
            <p>
              Follow the age and eligibility requirements for each game.
              If you’re too young to agree to these terms where you live,
              ask a parent or legal guardian to read them and agree on
              your behalf before you play.
            </p>
            <p>
              Children need permission from a parent or guardian before
              making purchases. Parents and guardians can use device and
              app store controls to manage spending.
            </p>
          </Section>

          <Section id="using">
            <p>
              We give you a limited, personal, non-exclusive and
              non-transferable licence to play our games for your own
              entertainment under these terms.
            </p>
            <p>To keep play fair and protect other players, please follow these rules.</p>
            <List
              items={[
                "Play without cheats, bots or exploits. Don’t manipulate scores, rankings, rewards, save files or purchases to gain an unfair advantage.",
                "Choose a respectful display name. Don’t impersonate another person or use abusive, hateful or sexually explicit names.",
                "Only access accounts, reviewer features and information you have permission to use. Don’t disrupt the game or its security.",
                "Don’t resell or distribute unauthorised copies of our games or assets, or use our services unlawfully.",
              ]}
            />
            <p>
              These rules preserve any rights the law gives you to
              examine software or carry out other protected activities.
            </p>
          </Section>

          <Section id="progress">
            <Sub title="Playing as a guest">
              <p>
                You can play Glass Blast without signing in with Google.
                The game saves progress on your device and can automatically
                create a guest profile when you connect to our online
                service. Clearing app storage, uninstalling the game or
                losing your device may leave you unable to recover guest
                progress. Device backups depend on your settings.
              </p>
            </Sub>

            <Sub title="Public rankings">
              <p>
                When you’re online, completed rounds can sync to the global
                and country leaderboards. Rounds played offline can sync
                later. Other players can see your display name, avatar,
                frame, rank and best score. Leaderboard data includes your
                public Player ID. Keep personal details out of your nickname.
              </p>
              <p>
                We may filter inappropriate names. If you think a name
                was blocked or a result was recorded in error, please
                contact us so we can review it.
              </p>
            </Sub>

            <Sub title="Saving and switching devices">
              <p>
                To back up your progress, open{" "}
                <strong className="text-(--ink)">
                  Settings → Save your progress → Connect Google
                </strong>
                . A linked profile saves automatically while you play.
                Before switching devices, connect to the internet, choose
                “Save now” and check that the save succeeds.
              </p>
              <p>
                On another device, choose “Restore with Google” and use
                the same Google account. Review the saved game before
                you confirm.{" "}
                <strong className="text-(--ink)">
                  Restoring replaces the progress on that device.
                </strong>{" "}
                Coins, items and scores from separate saves won’t be added
                together. We may be unable to recover progress that only
                existed on a lost device.
              </p>
            </Sub>
          </Section>

          <Section id="virtual-items">
            <p>
              Games may offer coins, abilities, themes, block styles,
              avatars and other virtual items through play, optional
              rewarded ads, promotions or purchases. You may use these
              items within the relevant game. They have no cash value
              and can’t be redeemed for money or transferred between
              games unless we expressly offer that feature.
            </p>
            <p>
              Purchasing an item gives you permission to use it in the
              game. The rights to the underlying software and artwork
              stay with their owners. Coins and abilities are used up
              when you spend them.
            </p>

            <Sub title="Glass Road Premium">
              <p>
                You can earn every Glass Road milestone reward through
                regular play. Premium is a one-time purchase that
                permanently doubles new Glass Road points from activation
                onwards. It leaves earlier points, round scores, personal
                bests, leaderboard scores and Blast Pass progress unchanged.
              </p>
              <p>
                For example, if you score 450 points with the boost active,
                you earn 900 Glass Road points. Your round score remains 450.
              </p>
            </Sub>

            <Sub title="Blast Pass Premium">
              <p>
                When available, Blast Pass seasons follow calendar months
                in Coordinated Universal Time (UTC). A season runs from
                midnight UTC on the first day of the month until the next
                month begins. Check the time remaining in the game before
                buying.
              </p>
              <p>
                <strong className="text-(--ink)">
                  Premium is a one-time purchase for the current season only.
                </strong>{" "}
                It doesn’t renew automatically. If you buy near the end of
                a season, you only get the time remaining in that season.
                The next season requires a separate purchase if you want
                its premium track.
              </p>
              <p>
                Play to reach reward tiers. Activating Premium lets you
                claim premium rewards for tiers you’ve already reached
                that season and those you reach before it ends. You still
                need to earn the remaining tiers.
              </p>
              <p>
                After the final tier, you can earn Bonus Gifts through
                further play. Each gift contains a randomly selected coin
                or ability reward. You can earn these gifts without
                buying Premium.
              </p>
              <p>
                Claim your rewards before the season ends. At the change
                of season, tier progress resets, the seasonal name colour
                expires and unclaimed rewards from the previous track
                become unavailable. You keep the cosmetics you claimed
                and any unspent coins and unused abilities.
              </p>
            </Sub>
          </Section>

          <Section id="purchases">
            <Sub title="Before you pay">
              <p>
                Purchases are optional. Glass Blast uses Google Play
                Billing on Android. Check the product, its duration where
                applicable and the final price in Google Play before
                confirming. If the item or price differs from what you
                expected, cancel checkout and contact us.
              </p>
              <p>
                Use only a payment method you’re authorised to use.
                Google Play’s payment terms also apply. We verify purchases
                with Google Play to deliver items and prevent duplicate
                rewards. Verification may require an internet connection.
              </p>
            </Sub>

            <Sub title="Missing items and restoring purchases">
              <p>
                If a payment went through but the item is missing, check
                your Google Play order status and reopen the game while
                online. Use the Google Play account that made the purchase
                and select{" "}
                <strong className="text-(--ink)">Settings → Restore purchases</strong>.
              </p>
              <p>
                This checks eligible purchases, such as permanent themes
                and Glass Road Premium. It won’t replenish spent coins or
                abilities or extend a season. To recover saved progress,
                use “Restore with Google” as described in{" "}
                <a className={linkStyle} href="#progress">section 3</a>.
              </p>
              <p>
                If you still need help, email <EmailLink /> or use{" "}
                <ContactLink />. Include the game name, item and Google
                Play order ID if available. Never share passwords,
                verification codes, purchase tokens or card details.
              </p>
            </Sub>

            <Sub title="Refunds">
              <p>
                Refund eligibility depends on the purchase, applicable
                law and the store’s policies. See{" "}
                <a
                  className={linkStyle}
                  href="https://support.google.com/googleplay/answer/2479637?hl=en-GB"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Play’s refund policy
                </a>{" "}
                for instructions. A refund or reversed payment may remove
                access to the corresponding item or benefit.
              </p>
              <p>
                You retain your legal rights if paid content is faulty,
                unavailable or different from its description.
              </p>
            </Sub>
          </Section>

          <Section id="ads">
            <p>
              Glass Blast uses Google AdMob for banner ads and optional
              rewarded videos. Starting with version 1.0.37 on Android,
              we can also use Unity Ads through AdMob to show ads to
              eligible adults.
            </p>
            <p>
              Ad availability depends on your connection, region, age
              settings, privacy choices and whether a provider has an ad
              to show. If the button says “Ad unavailable”, you can keep
              playing and try again later.
            </p>
            <Sub title="How rewarded videos work">
              <p>
                Before each video, the game shows what you can earn and
                what you need to do. If an unlock takes several videos,
                the game shows how many you need and your progress. You
                choose whether to watch each one.
              </p>
              <p>
                You can decline and keep playing. For example, you can
                claim your regular daily gift without watching an ad.
                Completing the optional video doubles that gift.
              </p>
              <p>
                We grant the reward when you complete the action shown.
                If you close a video before earning the reward, it may
                not count towards an unlock or earn the extra item.
                If you completed the action but your reward or progress
                is missing, use <ContactLink /> and tell us what you
                expected to receive and roughly when you watched.
                We’ll investigate.
              </p>
            </Sub>
            <p>
              Showing an ad doesn’t mean we endorse the advertiser or
              its products. The advertiser’s terms apply to any purchases
              or other dealings you have with it.
            </p>
          </Section>

          <Section id="content">
            <p>
              Our games include software, artwork, music, branding and
              other material that we own or use under licence. Those
              rights remain with their respective owners.
            </p>
            <p>
              You may share your gameplay screenshots and recordings,
              including in monetised reviews and videos. Please don’t
              imply that we endorse your work or distribute game assets
              separately. This permission covers only material we can
              license. You may need separate permission for third-party
              music, ads or other content in a recording.
            </p>
          </Section>

          <Section id="updates">
            <p>
              We may update our games to fix problems, improve performance,
              adjust gameplay balance and rewards or introduce new features.
              Online features, including rankings, cloud saves and purchase
              verification, may need an internet connection and a current
              version of the game.
            </p>
            <p>
              We aim to keep the games running reliably. Maintenance,
              network problems or changes to devices and operating systems
              may affect availability or compatibility.
            </p>
            <p>
              If we discontinue a service or a change materially affects
              paid content, we’ll give reasonable notice where practicable
              and provide the notice and remedies required by law.
            </p>
          </Section>

          <Section id="enforcement">
            <p>
              If you seriously or repeatedly breach these terms, we may
              restrict your access to the affected online features. We’ll
              act proportionately and explain our decision where practical.
              Fraud, security risks or unlawful conduct may require
              immediate action.
            </p>
            <p>
              If you believe we made a mistake, ask us to review it
              through <ContactLink />. Include the game name, your public
              Player ID if available and a short description of what happened.
            </p>
          </Section>

          <Section id="privacy">
            <p>
              Our{" "}
              <Link to="/privacy" className={linkStyle}>Privacy Policy</Link>{" "}
              explains how we handle information, including guest profiles,
              Google sign-in, Supabase cloud saves, public rankings,
              purchases, ads and optional Google Analytics for Firebase.
            </p>
            <Sub title="Analytics and ad choices">
              <p>
                Agreeing to these terms leaves your privacy choices unchanged.
                Game analytics is off by default in the public Android
                version of Glass Blast. If you selected an age of 18 or
                older, you can turn it on or off in{" "}
                <strong className="text-(--ink)">Settings → Privacy Choices</strong>.
                The same menu shows the ad privacy options available to
                you. Turning off game analytics doesn’t
                stop score syncing, advertising or ad measurement.
              </p>
              <p>
                We request non-personalised ads for all players. For players
                under 18, those who choose “Prefer not to say” and those
                whose age is unknown, we keep game analytics off and request
                child-directed treatment for ads. See{" "}
                <Link to="/privacy#ad-choices" className={linkStyle}>
                  how our advertising partners use information
                </Link>{" "}
                and{" "}
                <Link to="/privacy#children" className={linkStyle}>
                  how we protect younger players
                </Link>.
              </p>
            </Sub>

            <Sub title="Optional Google Play reviews">
              <p>
                If you selected an age of 18 or older, Glass Blast may ask
                Google Play to show a review prompt after five completed
                matches. Google Play decides whether it appears. You can
                dismiss it and keep playing. You can also use
                Settings → Rate on Google Play to visit the store listing.
              </p>
              <p>
                Your decision to leave a review and the rating you give
                have no effect on your progress, rewards or access to the
                game. Reviews of the public version can be seen by other
                people on Google Play.
              </p>
            </Sub>
            <Sub title="Deleting your account and associated data">
              <p>
                You can stop playing at any time. Uninstalling the game
                can remove your local save. Your online records may remain,
                and uninstalling won’t start a refund or deletion request.
              </p>
              <p>
                To request deletion of a guest or Google-linked game
                account and its data, email <EmailLink /> or open{" "}
                <ContactLink deletion>our deletion request page</ContactLink>{" "}
                and choose “Data deletion request”. You can also reach
                the form from Settings → Contact us. You can request
                deletion without reinstalling the game.
              </p>
              <p>
                Tell us which game and account you mean. If available,
                include the public Player ID from your profile. We may
                need to verify your request. Deletion can affect your
                ability to recover progress or purchases. Our Privacy
                Policy explains what we delete and which records we may
                need to keep.
              </p>
            </Sub>
          </Section>

          <Section id="responsibility">
            <p>
              We’ll use reasonable care and skill in providing our services.
              If something goes wrong, please contact us so we can
              investigate and help put it right.
            </p>
            <p>
              Where the law allows, we aren’t responsible for losses
              caused by circumstances outside our reasonable control or
              by your breach of these terms. We provide our games for
              personal entertainment. Where permitted by law, we exclude
              responsibility for business losses arising from their use.
            </p>
            <p>
              Nothing in these terms limits or excludes our liability
              for fraud, death or personal injury caused by negligence,
              or anything else for which the law prevents us from limiting
              or excluding liability. Your mandatory consumer rights
              remain in place.
            </p>
          </Section>

          <Section id="law">
            <p>
              If you have a concern, you can email <EmailLink /> or use{" "}
              <ContactLink /> so we can try to resolve it. You may also
              contact a consumer protection authority or bring a claim
              before a court that has jurisdiction.
            </p>
            <p>
              Applicable law determines which courts can hear a dispute.
              You keep any mandatory protections and rights to bring a
              claim where you live.
            </p>
          </Section>

          <Section id="changes">
            <p>
              We may revise these terms when our services or legal
              obligations change. We’ll update the date above and post
              the current version at{" "}
              <a href="https://games.desiglo.com/terms" className={linkStyle}>
                games.desiglo.com/terms
              </a>.
            </p>
            <p>
              For material changes, we’ll give appropriate notice and
              seek your agreement where required by law. Changes won’t
              take away rights you already have for earlier purchases.
            </p>
          </Section>

          <Section id="contact">
            <p>Get help with your game, a purchase or these terms.</p>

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
