"use client";
import { useState } from "react";
import { num, parseRank } from "@/lib/format";

interface Props {
  rank: number;
  min: number;
  max: number;
  onRank: (n: number) => void;
  onRange: (range: { min: number; max: number }) => void;
}

const text = (n: number) => (n ? num(n) : "");

/** Sıraya göre süzmenin iki yolu. İkisi aynı anda açılmaz: biri "nereye girebilirim", öbürü "bu sıralarda neler var". */
export function RankFilter({ rank, min, max, onRank, onRange }: Props) {
  const [picked, setPicked] = useState<"own" | "range" | null>(null);
  const mode = min || max ? "range" : picked ?? "own";
  const pick = (next: "own" | "range") => {
    setPicked(next);
    if (next === "own" && (min || max)) onRange({ min: 0, max: 0 });
    if (next === "range" && rank) onRank(0);
  };
  return (
    <div>
      <div className="modes" role="group" aria-label="Sıraya göre süz">
        <button type="button" aria-pressed={mode === "own"} onClick={() => pick("own")}>Kendi sıram</button>
        <button type="button" aria-pressed={mode === "range"} onClick={() => pick("range")}>Sıra aralığı</button>
      </div>
      {mode === "own" ? <Own rank={rank} onRank={onRank} /> : <Range min={min} max={max} onRange={onRange} />}
    </div>
  );
}

function Own({ rank, onRank }: Pick<Props, "rank" | "onRank">) {
  // Yazarken nokta eklenip imleç oynamasın diye kutudaki metin ayrı tutulur
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <input
      inputMode="numeric" autoComplete="off" aria-label="Başarı sıran" placeholder="Girebileceklerini gör, örneğin 70.000"
      value={draft ?? text(rank)}
      onChange={(e) => { setDraft(e.target.value); onRank(parseRank(e.target.value)); }}
      onBlur={() => setDraft(null)}
    />
  );
}

/** Yazılanlar "Uygula"ya basınca geçerli olur: ikinci sayı yazılırken liste boşalmasın. */
function Range({ min, max, onRange }: Pick<Props, "min" | "max" | "onRange">) {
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
      <button type="submit" className="btn">Uygula</button>
    </form>
  );
}
