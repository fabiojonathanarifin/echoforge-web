import Link from "next/link";
import Image from "next/image";
import { Newsreader } from "next/font/google";

export const metadata = {
  title: "Terms of Service | Relic",
  description: "The terms for using Relic by EchoForge.",
  alternates: { canonical: "https://echoforge.to/relic/terms" },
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
const LEGAL_EMAIL = "legal@echoforge.to";
const SUPPORT_EMAIL = "support@echoforge.to";
const APPLE_EULA_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

const SECTIONS = [
  { id: "who", title: "Who we are" },
  { id: "eligibility", title: "Who can use Relic" },
  { id: "account", title: "Your account" },
  { id: "subscriptions", title: "Plans and subscriptions" },
  { id: "apple", title: "Apple App Store terms" },
  { id: "content", title: "Your content" },
  { id: "others", title: "Information about other people" },
  { id: "card", title: "Your public Relic card" },
  { id: "ai", title: "AI output" },
  { id: "use", title: "Acceptable use" },
  { id: "ours", title: "Our app and rights" },
  { id: "termination", title: "Ending your use" },
  { id: "disclaimers", title: "Disclaimers" },
  { id: "liability", title: "Limitation of liability" },
  { id: "law", title: "Governing law" },
  { id: "changes", title: "Changes to these terms" },
  { id: "contact", title: "Contact" },
];

export default function RelicTermsPage() {
  return (
    <LegalShell title="Terms of Service" current="terms">
      <Section id="who" title="Who we are">
        <P>
          Relic is made by EchoForge (&quot;we&quot;, &quot;us&quot;). These terms are an agreement between you
          and EchoForge for your use of the Relic app, your Relic card and this website. By creating an account
          or using Relic, you agree to these terms and to our{" "}
          <A href="/relic/privacy">Privacy Policy</A>. If you do not agree, do not use Relic.
        </P>
      </Section>

      <Section id="eligibility" title="Who can use Relic">
        <P>
          You must be at least 13 years old to use Relic. If you are under the age of majority where you live,
          you may use Relic only with the permission of a parent or guardian, who agrees to these terms for you.
        </P>
      </Section>

      <Section id="account" title="Your account">
        <P>
          You sign in with Apple, Google, or an email and password. Keep your sign-in secure and tell us at{" "}
          <A href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</A> if you think someone else has accessed your
          account. You are responsible for activity on your account.
        </P>
      </Section>

      <Section id="subscriptions" title="Plans and subscriptions">
        <List>
          <li>
            <Strong>Free.</Strong> Relic is free for up to 10 contacts.
          </li>
          <li>
            <Strong>Relic Pro.</Strong> Removes the contact limit. Available as a monthly or yearly
            subscription. Current prices are shown in the app before you buy.
          </li>
          <li>
            <Strong>Billing.</Strong> Subscriptions are sold and billed by the Apple App Store or Google Play,
            and charged to your store account when you confirm the purchase.
          </li>
          <li>
            <Strong>Renewal.</Strong> Subscriptions renew automatically for the same period and price unless you
            cancel at least 24 hours before the current period ends.
          </li>
          <li>
            <Strong>Cancelling.</Strong> Manage or cancel your subscription in your App Store or Google Play
            account settings. Cancelling stops the next renewal; you keep Pro until the end of the period you
            paid for. Deleting your Relic account does not cancel a subscription.
          </li>
          <li>
            <Strong>Refunds.</Strong> Refunds are handled by Apple or Google under their refund policies. We
            cannot issue refunds for store purchases ourselves.
          </li>
          <li>
            <Strong>Price changes.</Strong> If we change the price of a subscription, the store will tell you in
            advance as its rules require.
          </li>
        </List>
      </Section>

      <Section id="apple" title="Apple App Store terms">
        <P>
          If you downloaded Relic from the Apple App Store, Apple&apos;s{" "}
          <A href={APPLE_EULA_URL}>Licensed Application End User License Agreement</A> also applies. Where it
          conflicts with these terms, these terms apply to the extent the Apple agreement allows. You also agree
          that:
        </P>
        <List>
          <li>These terms are between you and EchoForge only, not Apple. EchoForge, not Apple, is responsible for Relic and its content.</li>
          <li>Apple has no obligation to provide maintenance or support for Relic.</li>
          <li>
            If Relic fails to meet any applicable warranty, you may notify Apple, and Apple may refund the
            purchase price. To the maximum extent the law allows, Apple has no other warranty obligation for
            Relic.
          </li>
          <li>
            EchoForge, not Apple, is responsible for any claims about Relic, including product liability claims,
            claims that Relic fails to meet legal or regulatory requirements, consumer protection claims, and
            claims that Relic infringes someone else&apos;s intellectual property.
          </li>
          <li>You are not in a country under a U.S. Government embargo or on a U.S. Government list of prohibited or restricted parties.</li>
          <li>Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you.</li>
        </List>
      </Section>

      <Section id="content" title="Your content">
        <P>
          Your notes, recordings, contacts and briefs are your content. You keep ownership of it. You give us
          permission to store, process and display your content only as needed to run Relic for you, including
          sending it to the service providers listed in our Privacy Policy to transcribe notes and generate
          briefs. If you turn on your Relic card, you also give us permission to show that card publicly.
        </P>
      </Section>

      <Section id="others" title="Information about other people">
        <P>
          Relic is built for recording details about the people you meet. You are responsible for collecting and
          using that information lawfully, including any notice or consent the law where you live requires.
          Don&apos;t record anything you have no right to record, such as a conversation you are not allowed to
          record, or sensitive information someone shared with you in confidence that you are not permitted to
          keep. Use what you record to build genuine relationships, never to harass, stalk, discriminate against
          or harm anyone.
        </P>
      </Section>

      <Section id="card" title="Your public Relic card">
        <P>
          If you turn on your card, anyone with its link can see the details you put on it. Only publish
          information you are comfortable making public. Your card must not:
        </P>
        <List>
          <li>Impersonate another person or organization, or misrepresent who you are.</li>
          <li>Contain unlawful, abusive, hateful, sexually explicit or misleading content.</li>
          <li>Link to malware, phishing or other harmful sites.</li>
          <li>Infringe someone else&apos;s rights, including trademarks and copyright.</li>
        </List>
        <P>We may remove or disable a card, or reclaim a handle, that breaks these rules.</P>
      </Section>

      <Section id="ai" title="AI output">
        <P>
          Relic uses AI to transcribe notes, extract details and write briefs. AI output can be wrong,
          incomplete or out of date: it may mishear a name, miss a commitment or misstate a detail. Review the
          details before you save them and before you rely on a brief. Relic is a memory aid, not professional,
          legal or financial advice.
        </P>
      </Section>

      <Section id="use" title="Acceptable use">
        <P>You agree not to:</P>
        <List>
          <li>Break any law, or use Relic to violate anyone&apos;s privacy or other rights.</li>
          <li>Upload malware or try to break, overload or get around the security of Relic.</li>
          <li>Access another person&apos;s account or data without permission.</li>
          <li>Copy, resell, reverse engineer or build a competing product from Relic, except where the law allows it.</li>
          <li>Use bots or scripts to access Relic or scrape public cards.</li>
        </List>
      </Section>

      <Section id="ours" title="Our app and rights">
        <P>
          Relic, its design, code and brand belong to EchoForge. We give you a personal, non-exclusive,
          non-transferable, revocable license to use Relic under these terms. If you send us feedback, we may use
          it without any obligation to you.
        </P>
      </Section>

      <Section id="termination" title="Ending your use">
        <P>
          You can stop using Relic at any time and delete your account in Settings. We may suspend or end your
          access if you seriously or repeatedly break these terms, if the law requires it, or to protect other
          people or Relic. Where reasonable, we will tell you first. Sections that by their nature should
          survive, such as disclaimers and limits of liability, continue after your use ends.
        </P>
      </Section>

      <Section id="disclaimers" title="Disclaimers">
        <P>
          Relic is provided &quot;as is&quot; and &quot;as available&quot;. To the maximum extent the law
          allows, we disclaim all warranties, express or implied, including warranties of merchantability,
          fitness for a particular purpose and non-infringement. We do not promise that Relic will be
          uninterrupted, error-free, or that AI output will be accurate. Some places do not allow these
          disclaimers, so some may not apply to you.
        </P>
      </Section>

      <Section id="liability" title="Limitation of liability">
        <P>
          To the maximum extent the law allows, EchoForge will not be liable for any indirect, incidental,
          special, consequential or punitive damages, or for lost profits, revenue, data or goodwill, arising
          from your use of Relic. Our total liability for any claim about Relic is limited to the greater of the
          amount you paid for Relic in the 12 months before the claim, or 50 US dollars. Nothing in these terms
          limits liability that cannot be limited by law.
        </P>
      </Section>

      <Section id="law" title="Governing law">
        <P>
          These terms are governed by the laws of the State of California, United States, without regard to its
          conflict of law rules. If you are a consumer, you keep any protections the law where you live gives
          you that cannot be waived.
        </P>
      </Section>

      <Section id="changes" title="Changes to these terms">
        <P>
          We may update these terms. When we make material changes, we will update the effective date and tell
          you in the app or by email before they take effect. If you keep using Relic after that, the new terms
          apply.
        </P>
      </Section>

      <Section id="contact" title="Contact">
        <P>
          Questions about these terms? Email <A href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</A>. For help with
          the app, email <A href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</A>.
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
