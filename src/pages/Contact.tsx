import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUp, Cloud, Mail, ShieldCheck, ShoppingBag, Trophy } from "lucide-react";

const FORM_ENDPOINT = "https://formspree.io/f/mqpqoyzy";
const CONTACT_EMAIL = "contact@desiglo.com";
const GAME = "Glass Blast: Block Puzzle";
const DELETION = "Data deletion";

const fieldClass =
  "mt-2 w-full min-w-0 rounded-xl border border-(--line) bg-(--page) px-4 py-3 text-base text-(--ink) placeholder:text-(--muted) focus:border-(--accent)";
const linkStyle =
  "font-medium text-(--ink) underline decoration-(--accent) underline-offset-4 [overflow-wrap:anywhere] hover:decoration-current";
const buttonStyle =
  "inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800";

const help = [
  {
    icon: Cloud,
    title: "Recover a saved game",
    text: "Open Settings → Save your progress → Restore with Google. Use the Google account linked to your save. Restoring replaces the progress on this device.",
  },
  {
    icon: ShoppingBag,
    title: "Find a missing purchase",
    text: "Use the same Google Play account you bought the item with and open Settings → Restore purchases. If it’s still missing, tell us the item and your Google Play order ID if available.",
  },
  {
    icon: Trophy,
    title: "Check a leaderboard score",
    text: "Reconnect to the internet so completed rounds can sync. Glass Road Premium doubles new Road points only. Your round and leaderboard scores stay the same.",
  },
];

function EmailLink() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className={linkStyle}>
      {CONTACT_EMAIL}
    </a>
  );
}

export default function Contact() {
  const [requestType, setRequestType] = useState("");
  const [game, setGame] = useState(GAME);
  const isDeletion = requestType === DELETION;
  const isGlassBlast = game === GAME;
  const showPlayerId = isGlassBlast && (isDeletion || requestType === "Game support" ||
    requestType === "Purchase issue" || requestType === "Other data request");

  useEffect(() => {
    document.title = "Game Support & Privacy - Desiglo Games";
  }, []);

  function startDeletion() {
    setGame(GAME);
    setRequestType(DELETION);
  }

  return (
    <div className="g-container py-12 md:py-20">
      <header className="max-w-3xl">
        <span className="eyebrow">Desiglo Games</span>
        <h1 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-none tracking-tighter">
          Game support <span className="text-gradient">&amp; privacy</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-8 text-(--muted)">
          Need help with Glass Blast? Use the form or email <EmailLink />.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link to="#contact-form" className="inline-flex items-center gap-2 rounded-full bg-(--ink) px-5 py-3 text-sm font-semibold text-(--page) hover:opacity-90">
            <Mail size={16} aria-hidden="true" /> Send a message
          </Link>
          <Link to="#data-deletion" className="inline-flex items-center gap-2 py-2 text-sm font-semibold hover:underline">
            Account and data deletion <ArrowDown size={16} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <div className="mt-10 grid items-start gap-10 border-t border-(--line) pt-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-16">
        <aside className="order-last min-w-0 lg:order-first" aria-labelledby="quick-help">
          <h2 id="quick-help" className="text-2xl font-semibold tracking-tight">Quick help</h2>
          <ul className="mt-6 space-y-7">
            {help.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-(--accent-soft) text-(--accent)">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-6 text-(--muted)">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-(--line) pt-6 text-sm leading-6 text-(--muted)">
            To change analytics or review available ad choices, open{" "}
            <strong className="text-(--ink)">Settings → Privacy Choices</strong> in Glass Blast.
          </p>
        </aside>

        <form
          id="contact-form"
          aria-labelledby="contact-heading"
          tabIndex={-1}
          action={FORM_ENDPOINT}
          method="POST"
          className="min-w-0 scroll-mt-24 space-y-5 rounded-[1.5rem] border border-(--line) bg-(--surface) p-5 sm:p-8"
        >
          <div>
            <h2 id="contact-heading" className="text-2xl font-semibold tracking-tight">
              {isDeletion ? "Request deletion" : "Contact support"}
            </h2>
            <p className="mt-1 text-sm leading-6 text-(--muted)">Fields marked * are required.</p>
          </div>
          <input
            type="hidden"
            name="_subject"
            value={isDeletion
              ? (isGlassBlast ? "Glass Blast account or data deletion request" : "Desiglo Games data deletion request")
              : "Desiglo Games support or privacy request"}
          />
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />

          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="request-type" className="text-sm font-medium">Request type *</label>
              <select
                id="request-type"
                name="request_type"
                value={requestType}
                onChange={(event) => setRequestType(event.target.value)}
                required
                className={fieldClass}
              >
                <option value="" disabled>Select a request type</option>
                <option value="Game support">Game support</option>
                <option value="Purchase issue">Purchase issue</option>
                <option value="Privacy question">Privacy question</option>
                <option value={DELETION}>Data deletion request</option>
                <option value="Other data request">Access or correct data</option>
                <option value="Feedback">Feedback or other enquiry</option>
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="game" className="text-sm font-medium">Game *</label>
              <select
                id="game"
                name="game"
                value={game}
                onChange={(event) => setGame(event.target.value)}
                required
                className={fieldClass}
              >
                <option value={GAME}>{GAME}</option>
                <option value="Website or general enquiry">Website or general enquiry</option>
                <option value="Other">Other game</option>
              </select>
            </div>
          </div>

          {isDeletion && isGlassBlast && (
            <fieldset className="min-w-0 space-y-2">
              <legend className="mb-2 text-sm font-semibold">What would you like us to delete? *</legend>
              {[
                "My Glass Blast account and all associated data",
                "Only the specific data I describe below",
              ].map((scope) => (
                <label key={scope} className="flex cursor-pointer items-start gap-3 rounded-xl border border-(--line) bg-(--page) p-3 text-sm leading-6 focus-within:border-(--accent)">
                  <input type="radio" required name="deletion_scope" value={scope} className="mt-1 size-4 shrink-0 accent-(--accent)" />
                  {scope}
                </label>
              ))}
              <p className="text-sm leading-6 text-(--muted)">
                We review your request before deleting anything. No sign-in is needed.
              </p>
            </fieldset>
          )}

          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="email" className="text-sm font-medium">Reply email *</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className={fieldClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="name" className="text-sm font-medium">
                Name <span className="text-(--muted)">(optional)</span>
              </label>
              <input id="name" name="name" type="text" autoComplete="name" maxLength={100} className={fieldClass} />
            </div>
          </div>
          {showPlayerId && (
            <div>
              <label htmlFor="player-id" className="text-sm font-medium">
                Public Player ID <span className="text-(--muted)">(optional)</span>
              </label>
              <input
                id="player-id"
                name="player_id"
                type="text"
                autoComplete="off"
                spellCheck={false}
                maxLength={64}
                aria-describedby="player-id-help"
                className={fieldClass}
              />
              <p id="player-id-help" className="mt-2 text-sm leading-6 text-(--muted)">
                In Glass Blast, open Profile → Player ID → Copy. Leave this blank if you no longer have access.
              </p>
            </div>
          )}
          <div>
            <label htmlFor="message" className="text-sm font-medium">Message *</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              maxLength={5000}
              aria-describedby="message-help"
              placeholder={isDeletion
                ? "Tell us which account or records your request concerns."
                : "Tell us what happened and how we can help."}
              className={`${fieldClass} resize-y`}
            />
            <p id="message-help" className="mt-1 text-sm leading-6 text-(--muted)">
              Never send passwords, access codes, purchase tokens, card details or sensitive information about a child.
            </p>
          </div>

          <p className="text-sm leading-6 text-(--muted)">
            Formspree processes this form so we can respond to your request.
            Read our <Link to="/privacy" className={linkStyle}>Privacy Policy</Link> for details.
          </p>
          <button type="submit" className={`${buttonStyle} w-full sm:w-auto`}>
            {isDeletion ? "Send deletion request" : "Send message"}
          </button>
        </form>
      </div>

      <section
        id="data-deletion"
        tabIndex={-1}
        aria-labelledby="deletion-heading"
        className="mt-12 scroll-mt-24 rounded-[1.5rem] border border-(--line) bg-(--surface) p-5 sm:p-8 lg:mt-16 lg:p-10"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-(--muted)">
          <ShieldCheck size={18} className="text-(--accent)" aria-hidden="true" /> Desiglo Games
        </div>
        <h2 id="deletion-heading" className="mt-4 text-balance text-[clamp(1.5rem,3.5vw,2.3rem)] font-semibold leading-tight tracking-tight">
          Delete your Glass Blast account and data
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-(--muted)">
          You can request deletion of a guest or Google-linked account and its associated data, or just specific records.
          You can do this without signing in or reinstalling Glass Blast: Block Puzzle.
          Parents and guardians can make a request for a child.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link to="#contact-form" onClick={startDeletion} className={buttonStyle}>
            Start a deletion request <ArrowUp size={16} aria-hidden="true" />
          </Link>
          <p className="min-w-0 text-sm leading-6 text-(--muted)">or email <EmailLink /></p>
        </div>

        <ol className="mt-6 max-w-3xl list-decimal space-y-2 pl-5 leading-7 text-(--muted)">
          <li>Choose “Data deletion request” and select your whole account or specific data. If emailing, tell us which option you want.</li>
          <li>Include the game name, a reply email and, if available, your public Player ID from Profile → Player ID → Copy.</li>
          <li>Send the request. We may ask for limited details to verify it. Never send a password, access code, purchase token or card details.</li>
        </ol>

        <p className="mt-5 max-w-3xl leading-7 text-(--muted)">
          We aim to complete verified requests within <strong className="text-(--ink)">30 days</strong>.
          If we need more time, we’ll explain why and give an expected completion date.
        </p>

        <div className="mt-8 grid gap-7 border-t border-(--line) pt-8 md:grid-cols-2 md:gap-x-12">
          <div>
            <h3 className="text-lg font-semibold">What a full request covers</h3>
            <p className="mt-2 leading-7 text-(--muted)">
              We delete the game account and its Google sign-in link, profile, scores, leaderboard entries,
              round history, cloud saves and other associated information we control, subject to the exceptions below.
              This can prevent recovery of your progress.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Purchase records and exceptions</h3>
            <p className="mt-2 leading-7 text-(--muted)">
              We review any effect on purchase restoration with you. We keep only the records needed to support
              active purchases, prevent duplicate rewards or fraud, protect accounts or meet legal obligations.
              We’ll explain what we keep, why and for how long, and delete it when that need ends.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Messages and backups</h3>
            <p className="mt-2 leading-7 text-(--muted)">
              We delete routine support messages within 90 days of resolving the issue and deletion correspondence
              within 90 days of closing the request. This includes copies we control in email, Formspree and our
              database. Backup copies may remain until those backups expire.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Your device and Google account</h3>
            <p className="mt-2 leading-7 text-(--muted)">
              Your Google account and Google Play’s own order history remain with Google. To remove local data,
              use Android Settings → Apps → Glass Blast → Storage → Clear storage. This can permanently remove
              unsynced progress. Clearing storage alone leaves online records in place.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
