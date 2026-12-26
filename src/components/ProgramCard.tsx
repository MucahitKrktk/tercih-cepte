import Link from "next/link";
import { memo } from "react";
import { deptTitle } from "@/lib/data";
import type { Entry } from "@/lib/filters";
import { num } from "@/lib/format";
import type { Program } from "@/lib/types";

const lower = (s: string) => s.toLocaleLowerCase("tr");
export const TYPE_CLASS = { Devlet: "public", Vakıf: "private", KKTC: "cyprus", "Yurt dışı": "abroad" } as const;

function Rank({ programs }: { programs: Program[] }) {
  const ranked = programs.filter((p) => p.rank !== null);
  if (!ranked.length) return <div className="rank"><span>2026 başarı sırası</span><b className="none">Kontenjan dolmadı</b></div>;
  const first = ranked[0];
  const last = ranked.at(-1)!;
  // Aralığın iki ucunun ne olduğu: "burslu – ücretli" ya da "İngilizce – Türkçe"
  const ends = first.fee !== last.fee ? [lower(first.fee), lower(last.fee)] : first.lang !== last.lang ? [first.lang, last.lang] : [];
  return (
    <div className="rank">
      <span>2026 başarı sırası</span>
      <b className="n">{num(first.rank!)}{last !== first && ` – ${num(last.rank!)}`}</b>
      {ends.length > 0 && <span>{ends.join(" – ")}</span>}
    </div>
  );
}

export const ProgramCard = memo(function ProgramCard({ dept: d, programs }: Entry) {
  const accr = [...new Set(programs.map((p) => p.accr).filter(Boolean))];
  const facts = [
    ["Öğretim dili", [...new Set(programs.map((p) => p.lang))].join(", ")],
    ["Kontenjan", num(programs.reduce((n, p) => n + p.quota, 0))],
    ["Öğretim üyesi", d.teachers ?? "veri yok"],
    ["Akreditasyon", accr.join(", ") || "yok"],
  ];
  return (
    <li className="card program">
      <div className="top">
        <div>
          <p className="where"><span className={"badge " + TYPE_CLASS[d.type]}>{d.type}</span>{d.city}</p>
          <h3><Link href={`/program/${d.slug}/`} prefetch={false}>{d.uni}</Link></h3>
          <p>{deptTitle(d)}</p>
        </div>
        <Rank programs={programs} />
      </div>
      <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </li>
  );
});
