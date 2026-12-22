import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bug, Lightbulb, LayoutGrid, MessageCircle, Palette, Trophy } from "lucide-react";
import GameCover from "../components/GameCover";
import { featuredGame } from "../data/games";

const CONTACT_EMAIL = "contact@desiglo.com";

const entrance = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const highlights = [
  { icon: LayoutGrid, label: "6×6, 8×8 and 10×10" },
  { icon: Palette, label: "Themes & block styles" },
  { icon: Trophy, label: "Global and country rankings" },
];

export default function About() {
  const reducedMotion = useReducedMotion();
  const reveal = (delay = 0) => reducedMotion ? {} : entrance(delay);

  useEffect(() => {
    document.title = "About - Desiglo Games";
  }, []);

  return (
    <>
      {/* Intro */}
      <section className="g-container py-16 md:py-24">
        <motion.span {...reveal()} className="eyebrow">About Us</motion.span>
        <motion.h1
          {...reveal(0.06)}
          className="mt-5 max-w-3xl text-[clamp(2.25rem,6vw,4.6rem)] font-semibold leading-[1] tracking-[-0.05em]"
        >
          Small breaks.
          <br />
          <span className="text-gradient">Big fun.</span>
        </motion.h1>

        <div className="mt-10 grid gap-8 text-[17px] leading-8 text-(--muted) md:grid-cols-2 md:gap-12">
          <motion.p {...reveal(0.12)}>
            Desiglo Games is an independent game studio founded by{" "}
            <strong className="text-(--ink)">Bassam Malik</strong>. We make puzzles you can pick up
            for a few minutes and come back to when you’re ready to beat your best score.
          </motion.p>
          <motion.p {...reveal(0.18)}>
            Our favourite moments are small ones. A piece fits the last gap on a crowded board.
            One move clears three lines. In Glass Blast, we want every piece you place to feel as good as
            the moment the glass breaks.
          </motion.p>
        </div>
      </section>

      {/* Meet Glass Blast */}
      <section className="g-container pb-16 md:pb-24">
        <motion.div
          {...reveal()}
          className="grid overflow-hidden rounded-[32px] border border-(--line) bg-(--surface) lg:grid-cols-2"
        >
          <div className="relative aspect-[4/3] min-w-0 lg:aspect-auto lg:min-h-[440px]">
            <div className="absolute inset-0 grid place-items-stretch overflow-hidden">
              <GameCover game={featuredGame} />
            </div>
          </div>
          <div className="flex min-w-0 flex-col justify-center p-6 md:p-10 xl:p-12">
            <span className="eyebrow">Meet {featuredGame.title.split(":")[0]}</span>
            <h2 className="mt-5 text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
              {featuredGame.title}
            </h2>
            <p className="mt-4 leading-7 text-(--muted)">
              Drag pieces onto the board to clear full rows and columns. Leave room for the next shape,
              or use a hammer, lightning, rockets or a bomb to open up space.
            </p>
            <p className="mt-3 leading-7 text-(--muted)">
              Earn points on Glass Road to unlock new looks for your board and profile.
              During a Blast Pass season, the same rounds also count towards seasonal rewards.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
              {highlights.map((h) => (
                <li
                  key={h.label}
                  className="flex items-center gap-2.5 rounded-xl border border-(--line) bg-(--surface-strong) px-3 py-2.5 text-sm"
                >
                  <h.icon size={16} aria-hidden="true" className="shrink-0 text-(--accent)" />
                  {h.label}
                </li>
              ))}
            </ul>
            <Link
              to={`/games/${featuredGame.slug}`}
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-(--ink) px-6 py-3.5 text-sm font-semibold text-(--page) transition hover:opacity-90"
            >
              View the game <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Guest play and optional cloud saves */}
      <section className="g-container pb-16 md:pb-24">
        <div className="grid gap-10 border-t border-(--line) pt-14 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <motion.h2
            {...reveal()}
            className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
          >
            Play as a guest.
            <br />
            <span className="text-(--muted)">Take your progress with you.</span>
          </motion.h2>
          <div className="space-y-5 text-[17px] leading-8 text-(--muted)">
            <motion.p {...reveal(0.08)}>
              You can play without signing in with Google. When you’re online, your scores can appear on
              global and country leaderboards. Pick a nickname you’re happy to share.
            </motion.p>
            <motion.p {...reveal(0.14)}>
              Switching phones? Open <strong className="text-(--ink)">Settings → Save your progress</strong>{" "}
              in Glass Blast to connect Google. Save before switching, then use the same Google account to
              restore your game on your new phone.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Get in touch */}
      <section className="g-container pb-24">
        <motion.div
          {...reveal()}
          className="relative overflow-hidden rounded-[32px] border border-(--line) bg-[linear-gradient(135deg,var(--surface),var(--surface-strong))] p-6 md:p-12"
        >
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-(--accent) opacity-20 blur-3xl" />
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex gap-2 text-(--accent)" aria-hidden="true">
                <Lightbulb size={20} />
                <Bug size={20} />
                <MessageCircle size={20} />
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Get in touch</h2>
              <p className="mt-3 max-w-lg leading-7 text-(--muted)">
                Have a suggestion, found a bug or need help with a purchase?
                Send a support request or email{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-(--ink) underline decoration-(--accent) underline-offset-4 [overflow-wrap:anywhere]"
                >
                  {CONTACT_EMAIL}
                </a>.
              </p>
            </div>
            <Link
              to="/contact#contact-form"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Open support form <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
