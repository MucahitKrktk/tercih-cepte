"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clearCompare, useCompare } from "@/lib/device";

export function CompareTray() {
  const list = useCompare();
  const path = usePathname();
  if (!list.length || path.startsWith("/karsilastir")) return null;
  return (
    <div className="tray" role="region" aria-label="Karşılaştırma listesi">
      <div className="wrap">
        <span>{list.map((p) => `${p.dept.uni.replace(" Üniversitesi", "")} ${p.dept.family}`).join(", ")}</span>
        <button type="button" className="link" onClick={clearCompare}>Temizle</button>
        <Link href={`/karsilastir/?k=${list.map((p) => p.code).join(",")}`}>Karşılaştır</Link>
      </div>
    </div>
  );
}
