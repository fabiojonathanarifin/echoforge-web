import Link from "next/link";
import Image from "next/image";
import { Newsreader } from "next/font/google";

export const metadata = {
  title: "Privacy Policy | Relic",
  description: "How Relic by EchoForge collects, uses and protects your information.",
  alternates: { canonical: "https://echoforge.to/relic/privacy" },
};

const newsreader = Newsreader({ subsets: ["latin"], weight: "400", display: "swap" });

const INK = "#171717";
const PAPER = "#FAF9F6";
const LINE = "#DEDDD8";
const SECONDARY = "#5C5C59";
const TERTIARY = "#8A8985";
const SERIF = newsreader.style.fontFamily;
const SANS =
  'ui-sans-serif, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "Helvetica Neue", Arial, sans-serif';
const MONO = 'Menlo, ui-monospace, "SF Mono", Consolas, monospace';

const EFFECTIVE_DATE = "December 10, 2026";
const PRIVACY_EMAIL = "privacy@echoforge.to";
const SUPPORT_EMAIL = "support@echoforge.to";

const SECTIONS = [
  { id: "summary", title: "The short version" },
  { id: "collect", title: "What we collect" },
  { id: "ai", title: "How AI processing works" },
  { id: "device", title: "What stays on your device" },
  { id: "use", title: "How we use information" },
  { id: "processors", title: "Service providers" },
  { id: "retention", title: "How long we keep it" },
  { id: "controls", title: "Your controls" },
  { id: "rights", title: "Your privacy rights" },
  { id: "transfers", title: "International transfers" },
  { id: "security", title: "Security" },
  { id: "children", title: "Children" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact" },
];

const PROCESSORS = [
  { name: "Supabase", role: "Sign-in, database and file storage", href: "https://supabase.com/privacy" },
  { name: "Soniox", role: "Speech-to-text for recordings under the Soniox disclosure", href: "https://soniox.com/policies/privacy-policy" },
  { name: "DeepInfra", role: "Speech-to-text for older versions of Relic", href: "https://deepinfra.com/privacy" },
  { name: "OpenRouter", role: "Routes AI requests to the language and vision models below", href: "https://openrouter.ai/privacy" },
  { name: "Google (Gemini)", role: "Primary language and vision model, reached through OpenRouter", href: "https://policies.google.com/privacy" },
  { name: "DeepSeek", role: "Fallback language model, reached through OpenRouter", href: "https://www.deepseek.com" },
  { name: "RevenueCat", role: "Subscription status", href: "https://www.revenuecat.com/privacy" },
  { name: "PostHog", role: "Product analytics", href: "https://posthog.com/privacy" },
  { name: "Sentry", role: "Crash and error reports", href: "https://sentry.io/privacy/" },
  { name: "Apple", role: "Sign in with Apple and App Store purchases", href: "https://www.apple.com/legal/privacy/" },
  { name: "Google", role: "Google sign-in and Google Play purchases", href: "https://policies.google.com/privacy" },
  { name: "Railway", role: "Hosting for this website and public Relic cards", href: "https://railway.com/legal/privacy" },
];

export default function RelicPrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" current="privacy">
      <Section id="summary" title="The short version">
        <P>
          EchoForge (&quot;we&quot;, &quot;us&quot;) makes Relic, an app that turns the notes you take after
          meeting people into briefs before you see them again. This policy explains what we collect, why, who
          helps us process it, and the choices you have.
        </P>
        <List>
          <li>We do not sell your data.</li>
          <li>We do not use your content to train AI models.</li>
          <li>Audio is deleted from our servers once your note is processed and saved.</li>
          <li>Your calendar never leaves your device.</li>
          <li>You can export every contact, or delete your account and its data, from Settings.</li>
        </List>
      </Section>

      <Section id="collect" title="What we collect">
        <H3>Your account</H3>
        <P>
          Your name and email address, from Sign in with Apple, Google sign-in, or email and password. If you
          use email and password, our sign-in provider stores your password in hashed form. If you use Sign in
          with Apple, we store a refresh token from Apple solely so we can revoke Relic&apos;s access to your
          Apple ID when you delete your account.
        </P>

        <H3>Voice notes</H3>
        <P>
          When you record a note, the audio is uploaded to our backend for transcription. The transcript and the
          details pulled from it (names, roles, commitments, personal details) are stored with the contact. The
          audio itself is deleted from our servers once the note is processed and saved.
        </P>

        <H3>Typed notes, pasted text and imported voice memos</H3>
        <P>
          Notes you type or paste into Relic, and recordings you choose to import from Voice Memos, are processed
          the same way as voice notes.
        </P>

        <H3>Business card photos</H3>
        <P>
          When you scan a business card, the photo is sent to a vision model to read the name, company, role
          and contact details. The photo is not kept after the text is extracted.
        </P>

        <H3>The people you meet</H3>
        <P>
          Relic stores information about the people you record: names, roles, companies, the commitments made on
          both sides, and the personal details you choose to note. You are responsible for having the right to
          record this information. We process it only to provide the service to you, and we never contact these
          people or use their information for any other purpose.
        </P>

        <H3>Your Relic card</H3>
        <P>
          The handle, name, title, company, links and tagline you enter for your own card. If you turn your card
          on, it is public at echoforge.to/r/&lt;handle&gt; and anyone with the link can see it. You can turn it
          off at any time.
        </P>

        <H3>Analytics</H3>
        <P>
          We use PostHog to record product events such as screens viewed and features used. These events are
          linked to your account ID so we can understand how Relic is used and fix problems. They do not include
          the content of your notes.
        </P>

        <H3>Crash reports</H3>
        <P>
          When the app crashes or hits an error, Sentry receives the error, technical details about your device
          and app version, and your account ID. We do not send your name, email, notes or audio with it.
        </P>

        <H3>No tracking</H3>
        <P>
          Relic does not track you across other companies' apps or websites, does not use your advertising
          identifier, and does not show ads.
        </P>

        <H3>Subscriptions</H3>
        <P>
          Purchases are handled by Apple (App Store) or Google Play. RevenueCat tells us whether your
          subscription is active. We never see your card details. We keep records of purchase events for billing
          and tax purposes.
        </P>
      </Section>

      <Section id="ai" title="How AI processing works">
        <P>
          When you allow Soniox processing in the app, Relic sends your recording and up to 30 recent
          contact names to Soniox for transcription and spelling. Relic requests deletion of the audio
          and transcript from Soniox after processing. Older versions of Relic use DeepInfra for transcription
          under their own in-app disclosure.
        </P>
        <P>
          Relic sends transcripts, notes and relevant contact details through OpenRouter to Google Gemini
          or DeepSeek to extract details and write briefs. Card photos go to vision models through OpenRouter.
        </P>
        <P>
          Relic asks for your permission in the app before it sends anything to these providers. You can turn
          AI processing off at any time in Settings, and Relic stops sending new captures until you allow it again.
        </P>
        <P>
          These providers process the content to return a result to us. We do not use your content to train AI
          models. Each provider handles data under its own terms, linked in the service providers section below.
        </P>
      </Section>

      <Section id="device" title="What stays on your device">
        <List>
          <li>
            <Strong>Calendar.</Strong> If you grant access, Relic reads event titles and times on your device to
            show briefs before meetings. Calendar data never leaves your device.
          </li>
          <li>
            <Strong>Reminders.</Strong> Reminders are local notifications scheduled on your device. We do not use
            push notification tokens.
          </li>
          <li>
            <Strong>Camera and microphone.</Strong> Used only when you start a card scan or a voice note.
          </li>
        </List>
      </Section>

      <Section id="use" title="How we use information">
        <List>
          <li>To provide Relic: transcribe notes, extract details, build briefs, and keep your contacts in sync.</li>
          <li>To publish your Relic card, if you turn it on.</li>
          <li>To manage your subscription and keep billing and tax records.</li>
          <li>To understand how Relic is used and fix bugs.</li>
          <li>To answer your support requests.</li>
        </List>
        <P>We do not sell your data or use your content to train AI models.</P>
      </Section>

      <Section id="processors" title="Service providers">
        <P>We use these providers to run Relic. Each handles data under its own privacy policy.</P>
        <dl className="mt-2 border-t" style={{ borderColor: LINE }}>
          {PROCESSORS.map((p) => (
            <div
              key={`${p.name}-${p.role}`}
              className="grid sm:grid-cols-[180px_1fr] gap-x-6 gap-y-1 py-4 border-b"
              style={{ borderColor: LINE }}
            >
              <dt className="text-[15px] font-semibold" style={{ fontFamily: SANS, color: INK }}>
                <A href={p.href}>{p.name}</A>
              </dt>
              <dd className="text-[15px] leading-relaxed" style={{ fontFamily: SANS, color: SECONDARY }}>
                {p.role}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="retention" title="How long we keep it">
        <List>
          <li>
            <Strong>Audio.</Strong> Deleted from our servers once the note is processed and saved, or when you discard it. A note waiting for your review keeps its audio until then, and deleting your account removes it.
          </li>
          <li>
            <Strong>Card photos.</Strong> Not kept after the text is extracted.
          </li>
          <li>
            <Strong>Contacts, transcripts, notes and briefs.</Strong> Kept with the contact until you delete that
            contact or your account.
          </li>
          <li>
            <Strong>Analytics events.</Strong> Kept for up to 12 months.
          </li>
          <li>
            <Strong>Purchase records.</Strong> Kept as long as needed for billing and tax obligations.
          </li>
        </List>
      </Section>

      <Section id="controls" title="Your controls">
        <List>
          <li>
            <Strong>View and edit.</Strong> You can view your contacts, edit their main details and notes, and
            delete them.
          </li>
          <li>
            <Strong>Export.</Strong> Export all your contacts as vCard or CSV in Settings, on any plan.
          </li>
          <li id="delete-account" className="scroll-mt-24">
            <Strong>Delete your Relic account.</Strong> In Relic, go to Settings and tap Delete account.
            If you no longer have the app, <A href={`mailto:${PRIVACY_EMAIL}?subject=Delete%20my%20Relic%20account`}>email our privacy team</A>{" "}
            from the address you use to sign in. We may ask you to verify that the account is yours.
            Deletion removes your account, contacts, notes, recordings and briefs from our servers.
            We keep purchase records as needed for billing and tax. Analytics events expire within 12 months.
          </li>
          <li>
            <Strong>Manage your subscription.</Strong> Your subscription renews through the store where you bought it,
            independently of your Relic account. Manage or cancel in{" "}
            <A href="https://apps.apple.com/account/subscriptions">Apple subscriptions</A> or{" "}
            <A href="https://play.google.com/store/account/subscriptions">Google Play subscriptions</A>.
          </li>
          <li>
            <Strong>Permissions.</Strong> Turn off microphone, camera, calendar or notification
            access at any time in your device settings.
          </li>
          <li>
            <Strong>Your card.</Strong> Turn your public Relic card off at any time in the app.
          </li>
        </List>
      </Section>

      <Section id="rights" title="Your privacy rights">
        <P>
          Depending on where you live, you may have the right to access, correct, delete or export your personal
          information, to restrict or object to how we process it, and to withdraw consent. If you are in the
          European Economic Area, the United Kingdom or Switzerland, these rights come from the GDPR and similar
          laws, and you can complain to your local data protection authority. If you are a California resident,
          the CCPA gives you the right to know what we collect, to delete it, to correct it, and to opt out of
          its sale or sharing. We do not sell personal information, and we will not treat you differently for
          using these rights.
        </P>
        <P>
          To use any of these rights, email <A href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</A>. We may need
          to confirm your identity before acting on a request.
        </P>
      </Section>

      <Section id="transfers" title="International transfers">
        <P>
          Your information is processed in the United States and in other countries where our service providers
          operate. These countries may have different data protection laws from yours. Where the law requires
          safeguards for these transfers, we put them in place.
        </P>
      </Section>

      <Section id="security" title="Security">
        <P>
          Your data is tied to your account, and database access rules keep each account&apos;s data separate.
          Data travels over encrypted connections. No system is perfectly secure, so we cannot guarantee
          absolute security, but we work to protect your information and will notify you as the law requires if
          a breach affects it.
        </P>
      </Section>

      <Section id="children" title="Children">
        <P>
          Relic is not for children under 13, and children under 13 may not use it. We do not knowingly collect
          personal information from anyone under 13. If we learn that we have, we will delete it.
        </P>
      </Section>

      <Section id="changes" title="Changes to this policy">
        <P>
          We may update this policy. When we make material changes, we will update the effective date and tell
          you in the app or by email before the changes take effect.
        </P>
      </Section>

      <Section id="contact" title="Contact">
        <P>
          EchoForge operates Relic. For privacy questions or requests, email{" "}
          <A href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</A>. For help with the app, email{" "}
          <A href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</A>.
        </P>
      </Section>
    </LegalShell>
  );
}

function LegalShell({ title, current, children }) {
  return (
    <div
      className="min-h-screen selection:bg-[#171717] selection:text-[#FAF9F6]"
      style={{ backgroundColor: PAPER, color: INK, fontFamily: SANS }}
    >
      <header className="border-b" style={{ borderColor: LINE }}>
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/relic" className="inline-flex items-center gap-2 transition-opacity duration-150 hover:opacity-70">
            <Image src="/asset/relic/relic-mark.svg" alt="" width={26} height={26} unoptimized priority />
            <span className="text-lg font-semibold tracking-tight">relic</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm" style={{ color: SECONDARY }}>
            <Link
              href="/relic/privacy"
              aria-current={current === "privacy" ? "page" : undefined}
              className="transition-colors duration-150 hover:text-[#171717]"
              style={current === "privacy" ? { color: INK } : undefined}
            >
              Privacy
            </Link>
            <Link
              href="/relic/terms"
              aria-current={current === "terms" ? "page" : undefined}
              className="transition-colors duration-150 hover:text-[#171717]"
              style={current === "terms" ? { color: INK } : undefined}
            >
              Terms
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-24">
        <p className="text-xs tracking-[0.16em] uppercase mb-5" style={{ color: TERTIARY, fontFamily: MONO }}>
          Relic by EchoForge
        </p>
        <h1 className="text-5xl md:text-6xl tracking-[-0.02em] mb-4" style={{ fontFamily: SERIF, fontWeight: 400 }}>
          {title}
        </h1>
        <p className="text-sm" style={{ color: TERTIARY, fontFamily: MONO }}>
          Effective {EFFECTIVE_DATE}
        </p>

        <nav aria-label="On this page" className="mt-12 mb-16 border-t pt-6" style={{ borderColor: LINE }}>
          <p className="text-xs tracking-[0.16em] uppercase mb-4" style={{ color: TERTIARY, fontFamily: MONO }}>
            On this page
          </p>
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-[15px]">
            {SECTIONS.map((s, i) => (
              <li key={s.id} className="flex gap-3">
                <span style={{ color: TERTIARY, fontFamily: MONO }} className="text-xs pt-1 w-5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <a
                  href={`#${s.id}`}
                  className="transition-colors duration-150 hover:text-[#171717]"
                  style={{ color: SECONDARY }}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-16">{children}</div>
      </main>

      <footer className="border-t" style={{ borderColor: LINE }}>
        <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col sm:flex-row gap-4 sm:items-center justify-between text-sm" style={{ color: SECONDARY }}>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/relic" className="transition-colors duration-150 hover:text-[#171717]">
              Relic
            </Link>
            <Link href="/relic/privacy" className="transition-colors duration-150 hover:text-[#171717]">
              Privacy
            </Link>
            <Link href="/relic/terms" className="transition-colors duration-150 hover:text-[#171717]">
              Terms
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="transition-colors duration-150 hover:text-[#171717]">
              {SUPPORT_EMAIL}
            </a>
          </div>
          <p className="text-xs" style={{ color: TERTIARY, fontFamily: MONO }}>
            © {new Date().getFullYear()} EchoForge
          </p>
        </div>
      </footer>
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-8">
      <h2 className="text-3xl tracking-[-0.01em] mb-5" style={{ fontFamily: SERIF, fontWeight: 400 }}>
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function H3({ children }) {
  return (
    <h3 className="text-base font-semibold pt-3" style={{ color: INK }}>
      {children}
    </h3>
  );
}

function P({ children }) {
  return (
    <p className="text-[18px] leading-[1.6]" style={{ fontFamily: SERIF, color: INK }}>
      {children}
    </p>
  );
}

function List({ children }) {
  return (
    <ul
      className="space-y-3 pl-5 list-disc marker:text-[#8A8985] text-[18px] leading-[1.6]"
      style={{ fontFamily: SERIF, color: INK }}
    >
      {children}
    </ul>
  );
}

function Strong({ children }) {
  return (
    <span className="font-semibold text-[16px]" style={{ fontFamily: SANS }}>
      {children}
    </span>
  );
}

function A({ href, children }) {
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="underline underline-offset-4 decoration-[#DEDDD8] transition-colors duration-150 hover:decoration-[#171717]"
      style={{ color: INK }}
    >
      {children}
    </a>
  );
}
