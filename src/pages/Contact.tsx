import { useEffect } from "react";
import { Link } from "react-router-dom";

const FORM_ENDPOINT = "https://formspree.io/f/mqpqoyzy";

const fieldClass =
  "mt-2 w-full rounded-xl border border-(--line) bg-(--page) px-4 py-3 text-base text-(--ink) placeholder:text-(--muted) focus:border-(--accent)";

export default function Contact() {
  useEffect(() => {
    document.title = "Game Support & Privacy - Desiglo Games";
  }, []);

  return (
    <section className="g-container py-16 md:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow">We're here to help</span>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
          Game support <span className="text-gradient">& privacy.</span>
        </h1>

        <p className="mt-5 text-lg leading-8 text-(--muted)">
          Need help with Glass Blast or have a question about your information?
          Send us a message using the form below.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_2fr]">
        <aside className="space-y-6">
          <div className="rounded-2xl border border-(--line) bg-(--surface) p-6">
            <h2 className="text-lg font-semibold">How we can help</h2>
            <ul className="mt-4 space-y-3 leading-7 text-(--muted)">
              <li>Gameplay problems and bug reports</li>
              <li>Missing purchases or restoration issues</li>
              <li>Privacy questions and data requests</li>
              <li>Feedback and suggestions</li>
            </ul>
          </div>

          <p className="text-sm leading-6 text-(--muted)">
            Please do not send passwords, payment card details, or sensitive
            information about a child. For purchase issues, describe the item
            and what happened.
          </p>

          <p className="text-sm leading-6 text-(--muted)">
            For deletion requests, tell us which game and information your
            request concerns. We may ask for limited information to verify
            the request. Local game progress can normally be removed by
            clearing the app's storage.
          </p>
        </aside>

        <form
          action={FORM_ENDPOINT}
          method="POST"
          className="space-y-6 rounded-2xl border border-(--line) bg-(--surface) p-6 sm:p-8"
        >
          <input
            type="hidden"
            name="_subject"
            value="Desiglo Games support or privacy request"
          />

          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />

          <div>
            <label htmlFor="name" className="text-sm font-medium">
              Name <span className="text-(--muted)">(optional)</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              aria-describedby="email-help"
              className={fieldClass}
            />
            <p id="email-help" className="mt-2 text-sm text-(--muted)">
              Use an email address where we can reply to you.
            </p>
          </div>

          <div>
            <label htmlFor="request-type" className="text-sm font-medium">
              Request type *
            </label>
            <select
              id="request-type"
              name="request_type"
              defaultValue=""
              required
              className={fieldClass}
            >
              <option value="" disabled>
                Select a request type
              </option>
              <option value="Game support">Game support</option>
              <option value="Purchase issue">Purchase issue</option>
              <option value="Privacy question">Privacy question</option>
              <option value="Data deletion">Data deletion request</option>
              <option value="Other data request">
                Access, correction or other data request
              </option>
              <option value="Feedback">Feedback or other enquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="game" className="text-sm font-medium">
              Game *
            </label>
            <select
              id="game"
              name="game"
              defaultValue="Glass Blast: Block Puzzle"
              required
              className={fieldClass}
            >
              <option value="Glass Blast: Block Puzzle">
                Glass Blast: Block Puzzle
              </option>
              <option value="Website or general enquiry">
                Website or general enquiry
              </option>
              <option value="Other">Other — please mention it below</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-medium">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={7}
              maxLength={5000}
              placeholder="Tell us what you need help with."
              className={`${fieldClass} resize-y`}
            />
          </div>

          <p className="text-sm leading-6 text-(--muted)">
            We use the information you submit to respond to your request.
            Formspree processes the form submission on our behalf. Read our{" "}
            <Link
              to="/privacy"
              className="font-medium text-(--accent) underline underline-offset-4"
            >
              Privacy Policy
            </Link>{" "}
            for details.
          </p>

          <button
            type="submit"
            className="w-full rounded-full bg-(--accent) px-6 py-3.5 font-semibold text-white transition hover:bg-(--accent-hover) sm:w-auto"
          >
            Send message
          </button>

          <p className="text-sm text-(--muted)">
            Fields marked * are required.
          </p>
        </form>
      </div>
    </section>
  );
}