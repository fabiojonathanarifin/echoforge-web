import { ArrowUpRight } from "lucide-react";
import { BrandReveal } from "@/components/studio/BrandMotion";
import { OPEN_SOURCE_REPOSITORIES } from "@/lib/openSource";

export const metadata = {
  title: "Open source",
  description: "Free tools from EchoForge for building and shipping software. Explore mobile-release and fstack.",
  alternates: { canonical: "/open-source" },
};

export default function OpenSourcePage() {
  return (
    <section className="echo-wrap echo-inner-page">
      <BrandReveal className="echo-page-heading">
        <h1>Open source</h1>
        <p>We share tools for building and shipping software. Both projects are free to use and adapt under the MIT license.</p>
      </BrandReveal>
      <div className="echo-directory">
        {OPEN_SOURCE_REPOSITORIES.map(({ name, href, description, details, installFragment }) => (
          <BrandReveal key={href} as="article" className="echo-source-project">
            <h2>{name}</h2>
            <p>{description}</p>
            <p>{details}</p>
            <div className="echo-source-actions">
              <a className="echo-text-link" href={href}>View {name} on GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="echo-text-link" href={`${href}#${installFragment}`}>Install {name} <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </BrandReveal>
        ))}
      </div>
    </section>
  );
}
