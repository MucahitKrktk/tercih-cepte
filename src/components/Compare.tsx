"use client";
import Link from "next/link";
import { useMemo, useSyncExternalStore, type ReactNode } from "react";
import { BY_CODE, fullFamily, reason, variant } from "@/lib/data";
import { readCodes, removeCompare, useCompare } from "@/lib/device";
import { SUBJECTS } from "@/lib/families";
import { akts, num, score } from "@/lib/format";
import type { Program, Subject } from "@/lib/types";

const listeners = new Set<() => void>();
const subscribe = (f: () => void) => {
  listeners.add(f);
  window.addEventListener("popstate", f);
  return () => { listeners.delete(f); window.removeEventListener("popstate", f); };
};
const search = () => window.location.search;

/** Adreste liste varsa o, yoksa bu cihazdaki liste */
function useList() {
  const own = useCompare();
  const url = useSyncExternalStore(subscribe, search, () => "");
  return useMemo(() => {
    const shared = new URLSearchParams(url).get("k");
    return shared === null ? own : readCodes(shared).map((c) => BY_CODE.get(c)!);
  }, [own, url]);
}

export function Compare() {
  const list = useList();
  const remove = (code: string) => {
    window.history.replaceState(null, "", "?k=" + list.map((p) => p.code).filter((c) => c !== code).join(","));
    removeCompare(code);
    listeners.forEach((f) => f());
  };
  if (!list.length)
    return <div className="card pad text"><p>Henüz bölüm eklemedin. Bir bölümün sayfasında “Karşılaştırmaya ekle”ye bas. En fazla üç bölüm yan yana gelir.</p></div>;

  const row = (title: string, cell: (p: Program) => ReactNode) => (
    <tr key={title}><th scope="row">{title}</th>{list.map((p) => <td key={p.code}>{cell(p)}</td>)}</tr>
  );
  const amount = (p: Program, s: Subject) => p.dept.mix?.find((r) => r[0] === s)?.[1] ?? 0;
  const subjects = (Object.keys(SUBJECTS) as Subject[]).filter((s) => s !== "X");
  return (
    <div className="card pad scroll compare-box">
      <table className="compare" style={{ minWidth: 150 + list.length * 180 }}>
        <thead>
          <tr>
            <td style={{ width: 170 }} />
            {list.map((p) => (
              <th key={p.code} scope="col">
                <Link className="link" href={`/program/${p.dept.slug}/`}><b>{p.dept.uni}</b></Link>
                <br />{fullFamily(p.dept.family)}<br />
                <button type="button" className="link gray small" aria-label={`Çıkar: ${p.dept.uni}`} onClick={() => remove(p.code)}>Çıkar</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {row("2026 sırası", (p) => (p.rank ? <b className="big">{num(p.rank)}</b> : reason(p)))}
          {[2025, 2024, 2023].map((year) => row(`${year} sırası`, (p) => { const r = p.past[year - 2023]; return r ? num(r) : "yok"; }))}
          {row("Puan", (p) => (p.score ? score(p.score) : "yok"))}
          {row("Yerleşen", (p) => `${p.placed} / ${p.quota}`)}
          {row("Fakülte", (p) => p.dept.faculty)}
          {row("Şehir", (p) => p.dept.city)}
          {row("Dil ve burs", (p) => variant(p) + (p.special ? `, ${p.special}` : ""))}
          {row("Akreditasyon", (p) => p.accr ?? "kayıt yok")}
          {row("Öğretim üyesi", (p) => p.dept.teachers ?? "veri yok")}
          {subjects.map((s) => {
            const max = Math.max(1, ...list.map((p) => amount(p, s)));
            return row(SUBJECTS[s], (p) =>
              p.dept.mix ? (
                <div className="bars"><div><span>{akts(amount(p, s))} AKTS</span><i style={{ "--v": (amount(p, s) / max) * 100 + "%" } as React.CSSProperties} /></div></div>
              ) : <span className="gray small">plan yok ya da eksik</span>);
          })}
        </tbody>
      </table>
    </div>
  );
}
