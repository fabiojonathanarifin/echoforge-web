"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function StudioNav() {
  const pathname = usePathname();
  return <nav aria-label="Main navigation">
    <Link href="/apps" aria-current={pathname === "/apps" ? "page" : undefined}>Products</Link>
    <Link href="/open-source" aria-current={pathname === "/open-source" ? "page" : undefined}>Open source</Link>
    <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>Company</Link>
    <a href="mailto:support@echoforge.to">Contact <span aria-hidden="true">↗</span></a>
  </nav>;
}
