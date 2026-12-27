import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CompareTray } from "@/components/CompareTray";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Tercih Cepte: bilgisayar ve ilgili mühendislik bölümleri", template: "%s | Tercih Cepte" },
  description: "Türkiye’deki bilgisayar, yazılım, yapay zeka ve ilgili mühendislik programlarının 2026 başarı sıraları, ders planları, kadroları ve akreditasyonları.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <a className="skip" href="#main">İçeriğe geç</a>
        {children}
        <footer>
          <div className="wrap">
            Kaynaklar: ÖSYM, YÖK Atlas, YÖK Akademik, MÜDEK, ABET ve üniversitelerin ders planları. Tercihten önce resmî kılavuza bak.{" "}
            <Link className="link" href="/hakkinda/">Hakkında</Link>
            <p>© 2026 Mücahit Karakütük</p>
          </div>
        </footer>
        <CompareTray />
      </body>
    </html>
  );
}
