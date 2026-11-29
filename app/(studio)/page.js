import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EchoLines, SelectedProducts } from "@/components/studio/BrandElements";
import { BrandHero, BrandReveal } from "@/components/studio/BrandMotion";
import JsonLd from "@/components/studio/JsonLd";
import { BRAND_DESCRIPTION } from "@/constants/branding";
import { buildProductListGraph } from "@/lib/studioSeo";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <>
    <JsonLd data={buildProductListGraph({ featuredOnly: true })} />
    <BrandHero lines={<EchoLines />}>
      <div className="echo-hero-bottom echo-wrap">
        <div>
          <h1>{BRAND_DESCRIPTION}</h1>
          <p>Manage your money, call across borders, read with friends, or run your business.</p>
        </div>
        <a className="echo-text-link" href="#selected">Explore products <ArrowDown size={17} aria-hidden="true" /></a>
      </div>
    </BrandHero>
    <section id="selected" className="echo-section echo-wrap">
      <BrandReveal className="echo-section-heading">
        <h2>Featured products</h2>
        <Link className="echo-text-link" href="/apps">All products <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </BrandReveal>
      <SelectedProducts />
    </section>
  </>;
}
