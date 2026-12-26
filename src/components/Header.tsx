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
      <Link href="/bolum/bilgisayar/" aria-current={page("/bolum")}>Bölümleri tanı</Link>
      <Link href="/veri/" className="extra" aria-current={page("/veri")}>Veri hakkında</Link>
    </header>
  );
}
