import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { DEPARTMENTS, fullFamily } from "@/lib/data";
import { ENOUGH_PLANS, FAMILIES, SUBJECTS } from "@/lib/families";
import { PROFILES } from "@/lib/profiles";
import { FAMILY_STATS } from "@/lib/site";
import type { Subject } from "@/lib/types";

export const metadata: Metadata = {
  title: "Hangi bölüm sana göre?",
  description: "Bilgisayar, yazılım, yapay zeka, siber güvenlik ve ilgili mühendisliklerin farkları: ne öğretilir, mezunlar ne iş yapar, kime uyar.",
};

const COLUMNS: Subject[] = ["P", "M", "D", "Y"];
const compared = FAMILIES.filter((f) => FAMILY_STATS[f.name].plans >= ENOUGH_PLANS);
const value = (family: string, s: Subject) => Math.round(FAMILY_STATS[family].mix.find((m) => m[0] === s)?.[2] ?? 0);

function where(family: string) {
  const unis = [...new Set(DEPARTMENTS.filter((d) => d.family === family).map((d) => d.uni))];
  return unis.length === 1 ? `Yalnızca ${unis[0]}` : `${unis.length} üniversite`;
}

export default function FamiliesPage() {
  return (
    <>
      <div className="band">
        <Header />
        <div className="title wrap">
          <h1>Hangi bölüm sana göre?</h1>
          <p className="lead">Matematik, fizik ve programlama hepsinde var. Ayrıldıkları yer alan dersleri ve mezunların yöneldiği işler.</p>
        </div>
      </div>
      <main id="main" className="wrap guide">
        <ul className="families">
          {FAMILIES.map((f) => (
            <li key={f.slug} className="card">
              <p>{PROFILES[f.name].hook}</p>
              <h2><Link href={`/bolum/${f.slug}/`}>{fullFamily(f.name)}</Link></h2>
              <p className="gray small">{where(f.name)}</p>
            </li>
          ))}
        </ul>
        <div className="card pad">
          <h2>Zorunlu derslerin ne kadarı neye ayrılıyor?</h2>
          <p className="gray small intro">Üniversitelerin ders planlarından, AKTS’ye göre. Koyu olan, o konunun en çok okutulduğu bölüm. Az planı olan bölümler tabloda yok.</p>
          <div className="scroll">
            <table className="num">
              <thead><tr><th>Bölüm</th>{COLUMNS.map((s) => <th key={s}>{SUBJECTS[s]}</th>)}<th>Plan sayısı</th></tr></thead>
              <tbody>
                {compared.map((f) => (
                  <tr key={f.slug}>
                    <th scope="row">{f.short}</th>
                    {COLUMNS.map((s) => {
                      const v = value(f.name, s);
                      const top = v === Math.max(...compared.map((x) => value(x.name, s)));
                      return <td key={s}>{top ? <b>%{v}</b> : `%${v}`}</td>;
                    })}
                    <td className="gray">{FAMILY_STATS[f.name].plans}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}
