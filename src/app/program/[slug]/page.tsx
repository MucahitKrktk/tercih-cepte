import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CompareButton } from "@/components/CompareButton";
import { Curriculum } from "@/components/Curriculum";
import { Header } from "@/components/Header";
import { ListLink } from "@/components/ListLink";
import { TYPE_CLASS } from "@/components/ProgramCard";
import { Tabs } from "@/components/Tabs";
import { DEPARTMENTS, deptTitle, fullFamily, reason, variant } from "@/lib/data";
import { familyOf } from "@/lib/families";
import { num, score } from "@/lib/format";
import { DETAILS, programsOf } from "@/lib/site";
import type { Accreditation, Department, Details, Plan, Staff } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return DEPARTMENTS.find((d) => d.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => DEPARTMENTS.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const d = await find(props);
  const p = programsOf(d)[0];
  return {
    title: `${d.uni} ${deptTitle(d)}`,
    description: `${d.uni} ${deptTitle(d)} (${d.city}): ${p.rank ? `2026 başarı sırası ${num(p.rank)}, ` : ""}taban puanlar, ders planı, akademisyenler ve üniversite künyesi.`,
  };
}

const None = () => <span className="gray">yok</span>;
const day = (iso: string) => iso.split("-").reverse().join(".");
const Out = ({ href, children }: { href: string; children: ReactNode }) => <a className="link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

function Scores({ dept }: { dept: Department }) {
  const list = programsOf(dept);
  return (
    <>
      <h2>2026 sıra ve puan</h2>
      <div className="scroll">
        <table className="num">
          <thead>
            <tr>{["Program", "2026 sırası", "Puan", "Yerleşen"].map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.code}>
                <th scope="row">
                  {variant(p)}
                  {(p.special || p.abroad) && <><br /><span className="gray small">{[p.special && `${p.special} kontenjanı`, p.abroad && "yurt dışı ortaklı"].filter(Boolean).join(", ")}</span></>}
                </th>
                <td>{p.rank ? <b>{num(p.rank)}</b> : <span className="gray">{reason(p)}</span>}</td>
                <td>{p.score ? score(p.score) : <None />}</td>
                <td>{p.placed} / {p.quota}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="gray small" style={{ marginTop: 12 }}>
        Başarı sırası, programa en son yerleşen adayın sırasıdır.
        {list.some((p) => p.abroad) && " Yurt dışı ortaklı programın ders planı farklı olabilir."}
      </p>
    </>
  );
}

/** Her program için yıllar alt alta, sıranın nasıl değiştiği görülsün */
function History({ dept, info }: { dept: Department; info: Details }) {
  return (
    <>
      <h2>Yıllara göre sıra ve puan</h2>
      <div className="scroll">
        <table className="num history">
          <thead>
            <tr>{["Yıl", "Başarı sırası", "Taban puan", "Kontenjan"].map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          {programsOf(dept).map((p) => {
            const past = [2025, 2024, 2023].map((year) => ({ year, rank: p.past[year - 2023], score: info.history[p.code][year - 2023][0], quota: info.history[p.code][year - 2023][1] }));
            const rows = [{ year: 2026, rank: p.rank, score: p.score, quota: p.quota as number | null }, ...past.filter((r) => r.rank || r.quota)];
            return (
              <tbody key={p.code}>
                <tr><th className="group" colSpan={4} scope="rowgroup">{variant(p)}{p.special && `, ${p.special} kontenjanı`}</th></tr>
                {rows.map((r) => (
                  <tr key={r.year}>
                    <th scope="row">{r.year}</th>
                    <td>{r.rank ? <b>{num(r.rank)}</b> : <span className="gray">dolmadı</span>}</td>
                    <td>{r.score ? score(r.score) : <None />}</td>
                    <td>{r.quota ?? <None />}</td>
                  </tr>
                ))}
                {rows.length === 1 && <tr><td colSpan={4} className="gray small">Bu programın önceki yıllarda kaydı yok.</td></tr>}
              </tbody>
            );
          })}
        </table>
      </div>
    </>
  );
}

const Accreditations = ({ list }: { list: Accreditation[] }) => (
  <>
    <h2>Akreditasyon</h2>
    {list.length ? (
      <ul className="plain-list">
        {list.map((a, i) => (
          <li key={i}>
            <span>{a.url ? <Out href={a.url}>{a.agency}</Out> : a.agency}, {a.language} program</span>
            {a.until && <span>{day(a.until)} tarihine kadar</span>}
          </li>
        ))}
      </ul>
    ) : <p className="gray">MÜDEK, ABET, ASIIN ve ACQUIN kayıtlarında bu bölüm yok.</p>}
  </>
);

function Record({ dept: d, info }: { dept: Department; info: Details }) {
  const rows: [string, ReactNode][] = [
    ["Kuruluş", info.founded],
    ["Tür", d.type],
    ["Rektör", d.rector],
    ["Dekan", d.dean],
    ["Bölüm başkanı", d.head],
    ["Telefon", info.phone],
    ["E-posta", info.email && <a className="link" href={`mailto:${info.email}`}>{info.email}</a>],
    ["Web sitesi", info.website && <Out href={info.website}>{new URL(info.website).hostname.replace(/^www\./, "")}</Out>],
    ["Adres", info.address],
  ];
  return (
    <aside className="card pad record">
      <h2>Üniversite künyesi</h2>
      <dl>{rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </aside>
  );
}

function PlanBody({ plan, partial }: { plan: Plan | null; partial: boolean }) {
  if (!plan) return <p className="card pad">Üniversitenin yayımladığı bir ders planına ulaşılamadı.</p>;
  const note =
    plan.note ??
    (partial ? "Bu plan eksik ya da AKTS toplamı alışılmışın dışında. Üniversitenin sayfasından doğrula." : plan.summer ? "Bu üniversitede yaz dönemi de okutuluyor. Yaz dersleri ayrı başlıkta." : null);
  return (
    <div className="card pad">
      {note && <p className="note">{note}</p>}
      <Curriculum plan={plan} />
      {plan.url && <p className="small" style={{ marginTop: 24 }}><Out href={plan.url}>Üniversitenin ders planı sayfası</Out></p>}
    </div>
  );
}

const TITLES = ["Profesör", "Doçent", "Doktor öğretim üyesi", "Öğretim görevlisi", "Araştırma görevlisi"];

function People({ staff }: { staff: Staff | null }) {
  if (!staff) return <p className="card pad">YÖK Akademik’te bu bölüm için kayıt bulunamadı.</p>;
  return (
    <>
      {staff.map((people, i) => people.length > 0 && (
        <div key={i} className="card pad people">
          <h2>{TITLES[i]} <span className="n">{people.length}</span></h2>
          <ul>{people.map(([name, areas], j) => <li key={j}><b>{name}</b>{areas.length > 0 && <span>{areas.join(", ")}</span>}</li>)}</ul>
        </div>
      ))}
      <p className="gray small">Kaynak: YÖK Akademik, Aralık 2026. Adın altında çalışma alanları yazar.</p>
    </>
  );
}

export default async function ProgramPage(props: Props) {
  const d = await find(props);
  const info = DETAILS[d.slug];
  const list = programsOf(d);
  const regular = list.filter((p) => !p.special);
  const main = list[0];
  const facts: [string, ReactNode][] = [
    ["2026 başarı sırası", main.rank ? num(main.rank) : reason(main)],
    ["Taban puan", main.score ? score(main.score) : "yok"],
    ["Kontenjan", num(regular.reduce((n, p) => n + p.quota, 0))],
    ["Öğretim üyesi", d.teachers ?? "veri yok"],
    ["Akreditasyon", [...new Set(info.accr.map((a) => a.agency))].join(", ") || "yok"],
  ];
  return (
    <>
      <div className="band tall">
        <Header />
        <div className="title wrap">
          <ListLink className="link back">Listeye dön</ListLink>
          <h1>{d.uni}</h1>
          <p className="lead">{fullFamily(d.family)}</p>
          <p className="faculty">{d.faculty}</p>
          <p className="where"><span className={"badge " + TYPE_CLASS[d.type]}>{d.type}</span>{d.city}</p>
          <p className="more-links">
            <Link className="link" href={`/bolum/${familyOf(d.family).slug}/`}>{fullFamily(d.family)} nedir?</Link>
            <CompareButton code={main.code} />
          </p>
        </div>
      </div>
      <div className="wrap">
        <dl className="card facts">
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="n">{v}</dd></div>)}
        </dl>
        {regular.length > 1 && <p className="gray small under">Sıra ve puan {variant(main)} programın. Diğerleri aşağıdaki tabloda.</p>}
      </div>
      <Tabs aside={<Record dept={d} info={info} />} tabs={[
        { id: "genel", title: "Genel bilgi", content: <><div className="card pad"><Scores dept={d} /></div><div className="card pad"><History dept={d} info={info} /></div><div className="card pad"><Accreditations list={info.accr} /></div></> },
        { id: "ders-plani", title: "Ders planı", content: <PlanBody plan={info.plan} partial={d.plan === "partial"} /> },
        { id: "akademisyenler", title: "Akademisyenler", content: <People staff={info.staff} /> },
      ]} />
    </>
  );
}
