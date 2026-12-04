import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { HOME_FEATURED_PRODUCTS, STUDIO_PRODUCTS, getProductSummary, isFeaturedProduct } from "@/lib/studioProducts";
import { BrandReveal, ProductStage } from "./BrandMotion";

export function EchoLines({ className = "", variant = "hero" }) {
  const gradientId = `echo-thread-${variant}`;
  return (
    <svg className={`echo-lines ${className}`} viewBox="0 0 1600 850" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gradientId} x1="300" y1="850" x2="1350" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".48" stopColor="currentColor" stopOpacity=".26" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".65" />
        </linearGradient>
      </defs>
      <g className="echo-line-fan">{Array.from({ length: 23 }, (_, i) => (
        <path key={i} d={`M ${200 + i * 38} 980 C ${-250 + i * 43} ${340 + i * 6}, ${1120 + i * 22} ${160 + i * 15}, ${1150 + i * 37} -160`} stroke={`url(#${gradientId})`} strokeWidth=".7" />
      ))}</g>
      <g className="echo-line-current">{Array.from({ length: 15 }, (_, i) => (
        <path key={i} d={`M ${560 + i * 41} 980 C ${900 + i * 18} ${550 + i * 10}, ${1530 + i * 19} ${670 - i * 18}, 1760 ${230 - i * 14}`} stroke={`url(#${gradientId})`} strokeWidth=".8" />
      ))}</g>
    </svg>
  );
}

function ProductIcon({ product, size, className }) {
  const isRemote = product.icon.startsWith("https://");
  return <Image src={product.icon} alt="" width={size} height={size} unoptimized={isRemote} className={className} />;
}

export function ProductCollection({ compact = false }) {
  const collection = compact ? products.filter(product => !isFeaturedProduct(product)) : products;
  return <div className="echo-directory">{collection.map((product, index) => (
    <BrandReveal key={product.name} delay={(index % 2) * 0.08}><Link href={product.href} className="echo-directory-item">
      {product.icon ? <ProductIcon product={product} size={48} className="echo-icon" /> : <span aria-hidden="true" />}
      <div><h3>{product.name}</h3><p>{getProductSummary(product)}</p></div>
      <ArrowUpRight size={19} aria-hidden="true" />
    </Link></BrandReveal>
  ))}</div>;
}

export function SelectedProducts({ isHomepage = false }) {
  const collection = isHomepage ? HOME_FEATURED_PRODUCTS : products.filter(isFeaturedProduct);
  return <div className={isHomepage ? "echo-selected echo-home-selected" : "echo-selected"}>{collection.map((product, index) => {
    const detail = STUDIO_PRODUCTS[product.name];
    return <BrandReveal as="article" delay={(index % 2) * 0.1} className={`echo-product echo-product-${detail.tone}`} key={product.name}>
      <ProductStage name={product.name} media={detail.media}>
        <Link href={product.href} className="echo-art-caption" aria-label={`Visit ${product.name}`}>{product.icon ? <ProductIcon product={product} size={34} /> : <span className="echo-art-initial" aria-hidden="true">{product.name[0]}</span>}<span>{product.name}</span><ArrowUpRight size={18} aria-hidden="true" /></Link>
      </ProductStage>
      <div className="echo-product-copy"><p className="echo-meta">{detail.category}</p><h3><Link href={product.href}>{detail.title}</Link></h3><p>{detail.description}</p></div>
    </BrandReveal>;
  })}</div>;
}
