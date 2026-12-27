"use client";
import { useState } from "react";
import { num, parseRank } from "@/lib/format";

const text = (n: number) => (n ? num(n) : "");

/** Adayın kendi sırası: 2026'da o sırayla girilebilen bölümler kalır. */
export function OwnRank({ rank, onRank }: { rank: number; onRank: (n: number) => void }) {
  // Yazarken nokta eklenip imleç oynamasın diye kutudaki metin ayrı tutulur
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <input
      inputMode="numeric" autoComplete="off" placeholder="Girebileceklerini gör, örneğin 70.000"
      value={draft ?? text(rank)}
      onChange={(e) => { setDraft(e.target.value); onRank(parseRank(e.target.value)); }}
      onBlur={() => setDraft(null)}
    />
  );
}

/** İki sıra arasındaki bölümler. Yazılanlar "Uygula"ya basınca geçerli olur: ikinci sayı yazılırken liste boşalmasın. */
export function RankRange({ min, max, onRange }: { min: number; max: number; onRange: (range: { min: number; max: number }) => void }) {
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
        onRange({ min: a, max: b });
      }}
    >
      {field(0, "En az")}<span aria-hidden="true">–</span>{field(1, "En çok")}
      <button type="submit" className="btn light">Uygula</button>
    </form>
  );
}
