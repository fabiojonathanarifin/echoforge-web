"use client";

import Link from "next/link";
import Image from "next/image";
import { Newsreader } from "next/font/google";
import { motion, MotionConfig } from "framer-motion";
import { Mic, FileText, Bell, Handshake, Brain, ChevronDown } from "lucide-react";
import { useState } from "react";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const INK = "#171717";
const PAPER = "#FAF9F6";
const SURFACE = "#FFFFFF";
const SOFT = "#F1F0EC";
const LINE = "#DEDDD8";
const SECONDARY = "#5C5C59";
const TERTIARY = "#8A8985";

const SERIF = newsreader.style.fontFamily;
const SANS =
  'ui-sans-serif, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "Helvetica Neue", Arial, sans-serif';
const MONO = 'Menlo, ui-monospace, "SF Mono", Consolas, monospace';

const SUPPORT_EMAIL = "support@echoforge.to";
const EASE_OUT = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-80px" },
  variants: stagger,
};

const CULTURAL_PROOFS = [
  {
    name: "Bill Clinton",
    proof: "Kept a box of 10,000 index cards. Every person he met, every detail. Decades later he would remember your mother's name.",
  },
  {
    name: "Jim Farley",
    proof: "Greeted 50,000 people by name and asked about their families. That memory helped run the campaign that elected a President.",
  },
  {
    name: "The Mackay 66",
    proof: "America's best salesman kept a 66-question file on every client. Their kids, their goals, the last thing they worried about.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Speak",
    text: "After any meeting, record a quick voice note. Talk naturally. Mention names, what you discussed, what they care about, what was promised.",
  },
  {
    num: "02",
    title: "Review",
    text: "Relic transcribes the note and pulls out names, roles, commitments and personal details. You check them before anything is saved to your contacts.",
  },
  {
    num: "03",
    title: "Arrive prepared",
    text: "Before your next meeting, open their brief. What to remember, three ways to open, the promises still open, and the ask. All built from your own notes.",
  },
];

const FEATURES = [
  {
    icon: Mic,
    title: "Just talk for 30 seconds",
    desc: "Walk out of a meeting, hit record, say what happened. Relic pulls out the names, the commitments, the things they care about. No typing, no forms.",
  },
  {
    icon: FileText,
    title: "Walk in knowing their kids' names",
    desc: "Before you see them again, open the brief. Who they are, what to remember, three ways to open, the thing you owe them, and the ask you came for.",
  },
  {
    icon: Bell,
    title: "Reach out before they go cold",
    desc: "Relic reminds you when a relationship needs attention. The people who matter stay on your radar.",
  },
  {
    icon: Handshake,
    title: "Keep every promise you made",
    desc: "What they promised you, what you promised them. Both sides tracked, so the intro you offered over coffee actually happens.",
  },
  {
    icon: Brain,
    title: "Remember what makes people feel seen",
    desc: "Their daughter's recital, the wine they love, the project keeping them up at night. Everything you learn about someone, ready when you need it.",
  },
];

const FAQS = [
  {
    q: "What exactly is Relic?",
    a: "Relic is the brief you walk in with. After you meet someone, you talk for 30 seconds. Before you see them again, Relic hands you what to remember, the promises still open between you, three ways to open, and the ask you came for.",
  },
  {
    q: "How does the voice capture work?",
    a: "After a meeting, tap record and speak naturally for 30 to 90 seconds. Relic transcribes your words and pulls out names, roles, commitments, preferences and a summary. You review the details before they are saved to your contacts.",
  },
  {
    q: "What happens to my data?",
    a: "Your contacts and notes belong to your account and are never sold. Audio is deleted from our servers once your note is processed. We don't use your content to train AI models. You can export every contact as vCard or CSV, or delete your account and its data from Settings. The privacy policy has the details.",
  },
  {
    q: "What does a brief include?",
    a: "A short list of personal details worth remembering, up to three conversation openers tied to things they told you, the commitments still open on both sides, a suggested ask, and a follow-up step.",
  },
  {
    q: "Does it work offline?",
    a: "You can record a voice note without a connection. It waits on your phone and is processed when you are back online.",
  },
  {
    q: "What does it cost?",
    a: "Free for your first 10 people. Relic Pro, monthly or $199 a year. Subscriptions are billed through the App Store and you can cancel any time in your Apple ID settings.",
  },
  {
    q: "How do I get help?",
    a: `Email ${SUPPORT_EMAIL}. A person on our team reads every message and will get back to you.`,
  },
];

function RelicMark({ size = 28 }) {
  return (
    <Image
      src="/asset/relic/relic-mark.svg"
      alt=""
      width={size}
      height={size}
      unoptimized
      priority
    />
  );
}

function Wordmark({ size = 28 }) {
  return (
    <span className="inline-flex items-center gap-2">
      <RelicMark size={size} />
      <span className="text-lg font-semibold tracking-tight" style={{ color: INK }}>
        relic
      </span>
    </span>
  );
}

function Eyebrow({ children }) {
  return (
    <motion.p
      variants={fadeUp}
      className="text-xs tracking-[0.16em] uppercase mb-5"
      style={{ color: TERTIARY, fontFamily: MONO }}
    >
      {children}
    </motion.p>
  );
}

function FAQItem({ q, a, id }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `faq-panel-${id}`;
  return (
    <div className="border-b" style={{ borderColor: LINE }}>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between gap-4 py-6 text-left rounded-md transition-opacity duration-150 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ outlineColor: INK }}
        >
          <span className="text-lg font-semibold leading-snug" style={{ color: INK }}>
            {q}
          </span>
          <ChevronDown
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 ease-out"
            style={{ color: TERTIARY, transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <p className="pb-6 leading-relaxed" style={{ color: SECONDARY }}>
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

function AppStoreSoon({ align = "start" }) {
  return (
    <div className={`flex flex-col gap-3 ${align === "center" ? "items-center" : "items-start"}`}>
      <span
        className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-base font-semibold"
        style={{ backgroundColor: INK, color: PAPER }}
      >
        <svg width="16" height="19" viewBox="0 0 17 20" aria-hidden="true" fill="currentColor">
          <path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM11.6 3c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z" />
        </svg>
        Coming soon to the App Store
      </span>
      <p className="text-sm" style={{ color: TERTIARY }}>
        For iPhone. Questions before launch?{" "}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="underline underline-offset-4 transition-colors duration-150 hover:opacity-70"
          style={{ color: SECONDARY, textDecorationColor: LINE }}
        >
          {SUPPORT_EMAIL}
        </a>
      </p>
    </div>
  );
}

function SampleBrief() {
  const sections = [
    { label: "What to remember", lines: ["Wife Dana, twins started kindergarten", "Cutting back on coffee, into matcha now"] },
    { label: "Open loops", lines: ["You promised an intro to your LP", "He owes you the deck from the offsite"] },
    { label: "Ways to open", lines: ["Ask how the twins are settling in", "Bring up the matcha place near his office"] },
    { label: "The ask", lines: ["Get him to commit to the advisor call next week"] },
  ];

  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
      className="rounded-2xl p-2"
      style={{ backgroundColor: SOFT }}
    >
      <div
        className="rounded-xl px-7 pt-7 pb-8"
        style={{
          backgroundColor: SURFACE,
          boxShadow: "0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -12px rgba(23,23,23,0.12)",
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-7">
          <div>
            <p className="text-[28px] leading-tight" style={{ fontFamily: SERIF, color: INK }}>
              Marcus Reed
            </p>
            <p className="text-sm mt-1" style={{ color: TERTIARY }}>
              Partner, Northline Capital
            </p>
          </div>
          <span
            className="text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full shrink-0"
            style={{ color: SECONDARY, backgroundColor: SOFT, fontFamily: MONO }}
          >
            Sample brief
          </span>
        </div>
        <div className="space-y-6">
          {sections.map((s) => (
            <div key={s.label}>
              <p
                className="text-[11px] tracking-[0.14em] uppercase mb-2"
                style={{ color: TERTIARY, fontFamily: MONO }}
              >
                {s.label}
              </p>
              <ul className="space-y-1.5">
                {s.lines.map((line) => (
                  <li
                    key={line}
                    className="text-[17px] leading-snug"
                    style={{ color: INK, fontFamily: SERIF }}
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function RelicPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen selection:bg-[#171717] selection:text-[#FAF9F6]"
        style={{ backgroundColor: PAPER, color: INK, fontFamily: SANS }}
      >
        <nav className="sticky top-0 z-20 backdrop-blur-md" style={{ backgroundColor: "rgba(250,249,246,0.85)" }}>
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/relic" aria-label="Relic home" className="transition-opacity duration-150 hover:opacity-70">
              <Wordmark />
            </Link>
            <div className="flex items-center gap-7 text-sm" style={{ color: SECONDARY }}>
              <a href="#how-it-works" className="hidden sm:block transition-colors duration-150 hover:text-[#171717]">
                How it works
              </a>
              <a href="#faq" className="hidden sm:block transition-colors duration-150 hover:text-[#171717]">
                FAQ
              </a>
              <a href="#support" className="transition-colors duration-150 hover:text-[#171717]">
                Support
              </a>
            </div>
          </div>
        </nav>

        <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20 items-center">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="text-xs tracking-[0.16em] uppercase mb-7"
                style={{ color: TERTIARY, fontFamily: MONO }}
              >
                The briefing billionaires get on everyone they meet
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
                className="text-[44px] md:text-[64px] leading-[1.04] tracking-[-0.02em] mb-7"
                style={{ fontFamily: SERIF, fontWeight: 400 }}
              >
                Walk into every meeting like you have a chief of staff who{" "}
                <em className="italic" style={{ color: SECONDARY }}>
                  remembers everyone.
                </em>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
                className="text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
                style={{ color: SECONDARY }}
              >
                Record a 30-second voice note after you meet someone. Relic remembers what matters and
                briefs you before you see them again.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
              >
                <AppStoreSoon />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
            >
              <SampleBrief />
            </motion.div>
          </div>
        </section>

        <section style={{ backgroundColor: SOFT }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <motion.div {...inView} className="max-w-3xl">
              <motion.p
                variants={fadeUp}
                className="text-2xl md:text-3xl mb-8"
                style={{ fontFamily: SERIF }}
              >
                The most prepared person in the room usually wins it.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-xl md:text-2xl leading-relaxed"
                style={{ color: SECONDARY }}
              >
                You meet 20 people a week. You remember the deals, the intros, the follow-ups. But you
                forget their daughter&apos;s name. You forget they&apos;re vegan. You forget what you
                promised them three months ago.{" "}
                <span style={{ color: INK }}>The details that make people feel seen are the first to go.</span>
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <motion.div {...inView}>
            <Eyebrow>The pattern</Eyebrow>
            <motion.h2
              variants={fadeUp}
              className="text-4xl md:text-5xl tracking-[-0.015em] mb-14"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >
              They all had a system
            </motion.h2>
          </motion.div>

          <motion.div {...inView} className="grid md:grid-cols-3 gap-x-10 gap-y-12">
            {CULTURAL_PROOFS.map((p) => (
              <motion.div key={p.name} variants={fadeUp} className="border-t pt-6" style={{ borderColor: INK }}>
                <p className="text-sm font-semibold mb-3" style={{ color: INK }}>
                  {p.name}
                </p>
                <p className="leading-relaxed" style={{ color: SECONDARY }}>
                  {p.proof}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="text-2xl md:text-3xl mt-16 max-w-2xl"
            style={{ fontFamily: SERIF }}
          >
            They had a person who remembered everyone.{" "}
            <em className="italic" style={{ color: SECONDARY }}>
              Now you have Relic.
            </em>
          </motion.p>
        </section>

        <section id="how-it-works" className="border-t" style={{ borderColor: LINE }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <motion.div {...inView}>
              <Eyebrow>How it works</Eyebrow>
              <motion.h2
                variants={fadeUp}
                className="text-4xl md:text-5xl tracking-[-0.015em] mb-16 max-w-2xl"
                style={{ fontFamily: SERIF, fontWeight: 400 }}
              >
                Thirty seconds after, ready before the next
              </motion.h2>
            </motion.div>

            <motion.div {...inView} className="grid md:grid-cols-3 gap-12 md:gap-14">
              {STEPS.map((step) => (
                <motion.div key={step.num} variants={fadeUp}>
                  <p className="text-xs tracking-[0.14em] mb-5" style={{ color: TERTIARY, fontFamily: MONO }}>
                    {step.num}
                  </p>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="leading-relaxed" style={{ color: SECONDARY }}>
                    {step.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="features" style={{ backgroundColor: SURFACE }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <motion.div {...inView}>
              <Eyebrow>What you get</Eyebrow>
              <motion.h2
                variants={fadeUp}
                className="text-4xl md:text-5xl tracking-[-0.015em] mb-14 max-w-2xl"
                style={{ fontFamily: SERIF, fontWeight: 400 }}
              >
                Show up like you remember everyone
              </motion.h2>
            </motion.div>

            <motion.div {...inView}>
              {FEATURES.map((f) => (
                <motion.div
                  key={f.title}
                  variants={fadeUp}
                  className="flex gap-6 md:gap-8 py-8 border-t items-start"
                  style={{ borderColor: LINE }}
                >
                  <f.icon size={22} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: INK }} />
                  <div className="flex-1 md:flex md:items-start md:gap-12">
                    <h3 className="text-lg font-semibold mb-2 md:mb-0 md:w-72 md:shrink-0">{f.title}</h3>
                    <p className="leading-relaxed" style={{ color: SECONDARY }}>
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <motion.div {...inView} className="max-w-3xl">
            <Eyebrow>Built for</Eyebrow>
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl leading-snug tracking-[-0.01em] mb-8"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >
              Founders, investors, and anyone whose network is their edge
            </motion.h2>
            <motion.div variants={fadeUp} className="space-y-6 text-lg leading-relaxed" style={{ color: SECONDARY }}>
              <p>
                You live by the people you know. You want to remember that your co-investor&apos;s wife
                just had a baby, that your mentor prefers oat milk, and that you promised to intro someone
                to your LP three weeks ago. Relic hands you all of it the moment you need it.
              </p>
              <p>
                For founders first, then anyone in sales and BD who knows that relationships compound, and
                that the small details are what make them real.
              </p>
            </motion.div>
          </motion.div>
        </section>

        <section id="faq" className="border-t" style={{ borderColor: LINE }}>
          <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
            <motion.div {...inView}>
              <Eyebrow>Questions</Eyebrow>
              <motion.h2
                variants={fadeUp}
                className="text-4xl md:text-5xl tracking-[-0.015em] mb-10"
                style={{ fontFamily: SERIF, fontWeight: 400 }}
              >
                Frequently asked
              </motion.h2>
            </motion.div>
            <div className="border-t" style={{ borderColor: LINE }}>
              {FAQS.map((faq, i) => (
                <FAQItem key={faq.q} id={i} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </section>

        <section id="support" style={{ backgroundColor: INK, color: PAPER }}>
          <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid md:grid-cols-2 gap-10 items-end">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase mb-5" style={{ color: "#8F8E89", fontFamily: MONO }}>
                Support
              </p>
              <h2 className="text-3xl md:text-4xl tracking-[-0.01em]" style={{ fontFamily: SERIF, fontWeight: 400 }}>
                Need a hand with Relic?
              </h2>
              <p className="mt-4 text-lg leading-relaxed max-w-md" style={{ color: "#C1C0BA" }}>
                Account, billing, data export or deletion. Email us and a person on our team will get back
                to you.
              </p>
            </div>
            <div className="md:justify-self-end">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex items-center rounded-full px-6 py-3.5 text-base font-semibold transition-opacity duration-150 hover:opacity-85 active:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{ backgroundColor: PAPER, color: INK, outlineColor: PAPER }}
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <motion.div {...inView} className="max-w-2xl">
            <motion.h2
              variants={fadeUp}
              className="text-4xl md:text-5xl tracking-[-0.015em] mb-6"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >
              Your next meeting is tomorrow
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg mb-10 leading-relaxed" style={{ color: SECONDARY }}>
              Walk in knowing who you are talking to, what you promised them, and what to say next.
            </motion.p>
            <motion.div variants={fadeUp}>
              <AppStoreSoon />
            </motion.div>
          </motion.div>
        </section>

        <footer className="border-t" style={{ borderColor: LINE }}>
          <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <Wordmark size={24} />
              <span className="text-xs" style={{ color: TERTIARY }}>
                by EchoForge
              </span>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm" style={{ color: SECONDARY }}>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="transition-colors duration-150 hover:text-[#171717]">
                {SUPPORT_EMAIL}
              </a>
              <Link href="/relic/privacy" className="transition-colors duration-150 hover:text-[#171717]">
                Privacy
              </Link>
              <Link href="/relic/terms" className="transition-colors duration-150 hover:text-[#171717]">
                Terms
              </Link>
              <Link href="/" className="transition-colors duration-150 hover:text-[#171717]">
                EchoForge
              </Link>
            </div>

            <p className="text-xs" style={{ color: TERTIARY, fontFamily: MONO }}>
              © {new Date().getFullYear()} EchoForge
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
