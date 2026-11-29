import { ArrowUpRight } from "lucide-react";
import { LEGAL_OPERATOR, SUPPORT_EMAIL } from "@/constants/branding";
import { products } from "@/lib/products";
import { studioLegalLinks } from "@/lib/studioLegal";
import { BrandReveal } from "@/components/studio/BrandMotion";

export const metadata = { alternates: { canonical: "/legal" }, title: "Legal & support" };

export default function StudioLegal() {
  return <section className="echo-wrap echo-inner-page"><BrandReveal className="echo-page-heading"><p className="echo-meta">Legal & support</p><h1>Privacy, terms,<br />and support.</h1><p>Find product policies and operator details below. For support, email <a href="mailto:support@echoforge.to">support@echoforge.to</a>.</p><p>{LEGAL_OPERATOR} operates EchoForge. Our mailing address is 30 N. Gould St., #68292, Sheridan, WY 82801, USA.</p></BrandReveal><div className="echo-legal">{products.map(product => {
    const links = studioLegalLinks.filter(link => link.name.startsWith(`${product.name} - `));
    if (!links.length && !product.legalId) return null;
    if (product.legalId) {
      return <section key={product.name} id={product.legalId}>
        <h2>{product.name}</h2>
        <p>{LEGAL_OPERATOR} operates {product.name}.</p>
        <div><a href={`mailto:${SUPPORT_EMAIL}`}>Contact support<ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </section>;
    }
    return <section key={product.name}><h2>{product.name}</h2><div>{links.map(link => <a key={link.href} href={link.href}>{link.name.split(" - ")[1]}<ArrowUpRight size={16} aria-hidden="true" /></a>)}</div></section>;
  })}</div></section>;
}
