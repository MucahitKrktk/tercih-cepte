import Link from "next/link";
import { memo } from "react";
import { fullFamily, reason } from "@/lib/data";
import type { Entry } from "@/lib/filters";
import { num } from "@/lib/format";
import type { Program } from "@/lib/types";

const lower = (s: string) => s.toLocaleLowerCase("tr");
export const TYPE_CLASS = { Devlet: "public", Vakıf: "private", KKTC: "cyprus", "Yurt dışı": "abroad" } as const;

/** Programları birbirinden ayıran kısım: yalnızca ücret, yalnızca dil ya da ikisi */
function label(p: Program, programs: Program[]) {
  const differs = (key: "fee" | "lang") => programs.some((x) => x[key] !== p[key]);
  if (differs("lang")) return differs("fee") ? `${p.lang}, ${lower(p.fee)}` : p.lang;
  return p.fee;
}

/** Her programın sırası kendi satırında: burslunun ve ücretlinin sırası tek bir aralık gibi okunmasın */
function Rank({ programs }: { programs: Program[] }) {
  if (programs.length === 1) {
    const [p] = programs;
    return (
      <div className="rank">
        <span>2026 başarı sırası</span>
        {p.rank ? <b className="n">{num(p.rank)}</b> : <b className="none">{reason(p)}</b>}
      </div>
    );
  }
  return (
    <div className="rank">
      <span>2026 başarı sırası</span>
      <dl>
        {programs.map((p) => (
          <div key={p.code}><dt>{label(p, programs)}</dt><dd>{p.rank ? <b className="n">{num(p.rank)}</b> : lower(p.placed ? "Dolmadı" : "Yerleşen yok")}</dd></div>
        ))}
      </dl>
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
  const leaders = [["Rektör", d.rector], ["Dekan", d.dean], ["Bölüm başkanı", d.head]].filter(([, name]) => name);
  return (
    <li className="card program">
      <div className="top">
        <div>
          <p className="where"><span className={"badge " + TYPE_CLASS[d.type]}>{d.type}</span>{d.city}</p>
          <h3><Link href={`/program/${d.slug}/`} prefetch={false}>{d.uni}</Link></h3>
          <p>{fullFamily(d.family)}</p>
          <p className="gray small">{d.faculty}</p>
        </div>
        <Rank programs={programs} />
      </div>
      <dl className="about">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <ul className="leaders">{leaders.map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>
    </li>
  );
});
