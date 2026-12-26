import type { Metadata } from "next";
import { Compare } from "@/components/Compare";
import { PlainTitle } from "@/components/PlainTitle";

export const metadata: Metadata = { title: "Karşılaştırma", description: "En fazla üç programı sıra, puan, kadro ve ders ağırlığıyla yan yana gör." };

export default function ComparePage() {
  return <><PlainTitle title="Karşılaştırma" back /><main id="main" className="wrap"><Compare /></main></>;
}
