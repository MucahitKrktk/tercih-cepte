"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ListLink } from "./ListLink";

export function Header() {
  const path = usePathname();
  const page = (start: string) => (path.startsWith(start) ? "page" : undefined);
  return (
    <header className="head wrap">
      <ListLink className="brand">Tercih Cepte</ListLink>
      <ListLink current={path === "/" || path.startsWith("/program")}>Bölüm bul</ListLink>
      <Link href="/bolum/" aria-current={page("/bolum")}>Bölümleri tanı</Link>
      <Link href="/hakkinda/" className="extra" aria-current={page("/hakkinda")}>Hakkında</Link>
    </header>
  );
}
