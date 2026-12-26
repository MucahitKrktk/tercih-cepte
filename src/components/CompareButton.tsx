"use client";
import { toggleCompare, useCompare } from "@/lib/device";

export function CompareButton({ code }: { code: string }) {
  const added = useCompare().some((p) => p.code === code);
  return (
    <button type="button" className="link" onClick={() => toggleCompare(code)}>
      {added ? "Karşılaştırmadan çıkar" : "Karşılaştırmaya ekle"}
    </button>
  );
}
