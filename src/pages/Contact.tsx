import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const FORM_ENDPOINT = "https://formspree.io/f/mqpqoyzy";

const fieldClass =
  "mt-2 w-full rounded-xl border border-(--line) bg-(--page) px-4 py-3 text-base text-(--ink) placeholder:text-(--muted) focus:border-(--accent)";

export default function Contact() {
  const [requestType, setRequestType] = useState("");
  const isDeletion = requestType === "Data deletion";
  useEffect(() => {
    document.title = "Support & Data Deletion - Desiglo Games";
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

      <section
        id="data-deletion"
        aria-labelledby="deletion-heading"
        className="mt-10 rounded-2xl border border-(--line) bg-(--surface) p-6 sm:p-8"
      >
        <h2 id="deletion-heading" className="text-2xl font-semibold">
          Request deletion of your Glass Blast data
        </h2>
        <p className="mt-3 leading-7 text-(--muted)">
          Desiglo Games accepts data deletion requests without a game account.
          You can also contact us as a parent or guardian on behalf of your child.
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-(--muted)">
          <li>Select “Data deletion request” in the form below.</li>
          <li>Provide an email address where we can reply and select your game.</li>
          <li>
            Describe which information you want deleted. Do not include passwords,
            reviewer access codes or payment card details.
          </li>
          <li>
            Submit the form. We may request limited information to verify that
            the records belong to you before deleting them.
          </li>
        </ol>
        <p className="mt-4 leading-7 text-(--muted)">
          We aim to complete verified deletion requests within 30 days. If more
          time is needed, we will explain why and provide an expected completion date.
          Submitting this form does not immediately erase your data.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold">What we delete</h3>
            <p className="mt-2 leading-7 text-(--muted)">
              We delete support messages, contact information and other records
              we can identify as yours and no longer need to retain. This includes
              copies we control in Formspree, email and our database. Routine
              support messages are deleted within 90 days after the issue is
              resolved. The correspondence needed to complete your deletion
              request is also deleted within 90 days after the request is closed.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Purchase records and exceptions</h3>
            <p className="mt-2 leading-7 text-(--muted)">
              We retain minimum purchase-verification records while needed to
              support active purchases, restoration and duplicate-delivery
              protection. When you request deletion, we review these records and
              explain any effect on restoration before proceeding. If specific
              records must remain for fraud prevention or a legal obligation,
              we explain which records, the reason and the applicable retention
              period in our response. These records are deleted when that need ends.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Data stored on your device</h3>
            <p className="mt-2 leading-7 text-(--muted)">
              Your local name, avatar, frame, scores and progress can be removed
              through Android Settings → Apps → Glass Blast → Storage →
              Clear storage (wording varies by device). This resets local game
              data and cannot be undone through this form. We cannot remotely
              erase data stored only on your device.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Google and other providers</h3>
            <p className="mt-2 leading-7 text-(--muted)">
              Deleting our records does not delete Google Play’s own transaction
              records or data independently controlled by Google or other
              providers. Those providers handle requests for their own records
              under their privacy policies. See our Privacy Policy for details.
            </p>
          </div>
        </div>
        <a
          href="#contact-form"
          onClick={() => setRequestType("Data deletion")}
          className="mt-6 inline-block font-semibold text-(--accent) underline underline-offset-4"
        >
          Start a data deletion request
        </a>
      </section>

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
          id="contact-form"
          action={FORM_ENDPOINT}
          method="POST"
          className="space-y-6 rounded-2xl border border-(--line) bg-(--surface) p-6 sm:p-8"
        >
          <input
            type="hidden"
            name="_subject"
            value={isDeletion ? "Glass Blast data deletion request" : "Desiglo Games support or privacy request"}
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
              value={requestType}
              onChange={(event) => setRequestType(event.target.value)}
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
              placeholder={isDeletion ? "Describe the information you want deleted. Do not include passwords or payment card details." : "Tell us what you need help with."}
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
            {isDeletion ? "Send deletion request" : "Send message"}
          </button>

          <p className="text-sm text-(--muted)">
            Fields marked * are required.
          </p>
        </form>
      </div>
    </section>
  );
}