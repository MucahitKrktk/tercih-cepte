"use client";
import { useState } from "react";
import { num, parseRank } from "@/lib/format";

interface Props { min: number; max: number; onApply: (range: { min: number; max: number }) => void }

/** Yazılanlar "Uygula"ya basınca geçerli olur: ikinci sayı yazılırken liste boşalmasın. */
export function RankRange({ min, max, onApply }: Props) {
  const text = (n: number) => (n ? num(n) : "");
  const [draft, setDraft] = useState([text(min), text(max)]);
  const [applied, setApplied] = useState([min, max]);
  // Aralık dışarıdan değiştiyse (etiket kaldırıldı, hepsi temizlendi) kutular da değişsin
  if (applied[0] !== min || applied[1] !== max) {
    setApplied([min, max]);
    setDraft([text(min), text(max)]);
  }
  const field = (i: 0 | 1, label: string) => (
    <input
      inputMode="numeric" autoComplete="off" placeholder={label} aria-label={`${label} başarı sırası`}
      value={draft[i]}
      onChange={(e) => setDraft(i ? [draft[0], e.target.value] : [e.target.value, draft[1]])}
    />
  );
  return (
    <form
      className="range"
      onSubmit={(e) => {
        e.preventDefault();
        let [a, b] = draft.map(parseRank);
        if (a && b && a > b) [a, b] = [b, a];
        setDraft([text(a), text(b)]);
        onApply({ min: a, max: b });
      }}
    >
      {field(0, "En az")}<span aria-hidden="true">–</span>{field(1, "En çok")}
      <button type="submit" className="btn light">Uygula</button>
    </form>
  );
}
