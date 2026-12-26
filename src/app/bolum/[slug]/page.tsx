import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ListLink } from "@/components/ListLink";
import { NearList } from "@/components/NearList";
import { SubjectBars } from "@/components/SubjectBars";
import { byRank, fullFamily, REGULAR } from "@/lib/data";
import { FAMILIES } from "@/lib/families";
import { num } from "@/lib/format";
import { FAMILY_STATS } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return FAMILIES.find((f) => f.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => FAMILIES.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const f = await find(props);
  return { title: `${fullFamily(f.name)} nedir?`, description: f.text };
}

export default async function FamilyPage(props: Props) {
  const f = await find(props);
  const stats = FAMILY_STATS[f.name];
  const list = REGULAR.filter((p) => p.dept.family === f.name).sort(byRank);
  const ranked = list.filter((p) => p.rank);
  return (
    <>
      <div className="band">
        <Header />
        <div className="title wrap">
          <h1>{fullFamily(f.name)}</h1>
          <p className="lead">{f.text}</p>
        </div>
      </div>
      <div className="tabs">
        <nav className="wrap" aria-label="Bölümler">
          {FAMILIES.map((x) => <Link key={x.slug} href={`/bolum/${x.slug}/`} aria-current={x === f ? "page" : undefined}>{x.short}</Link>)}
        </nav>
      </div>
      <main id="main" className="wrap two">
        {stats.plans ? (
          <div className="pair">
            <div className="card pad">
              <h2>Zorunlu dersler ne üzerine?</h2>
              <p className="gray small" style={{ marginBottom: 18 }}>{stats.plans} ders planından. Konular ders adlarından otomatik ayrıldı.</p>
              <SubjectBars mix={stats.mix} />
            </div>
            <div className="card pad">
              <h2>En sık okutulan alan dersleri</h2>
              <p className="gray small" style={{ marginBottom: 10 }}>Matematik, fizik ve ortak dersler dışında. Aynı ders başka adla da okutuluyor olabilir.</p>
              <ul className="plain-list">
                {stats.courses.map(([name, n]) => <li key={name}><span>{name}</span><span className="n">{n} / {stats.plans} plan</span></li>)}
              </ul>
            </div>
          </div>
        ) : (
          <div className="card pad"><h2>Ders planı</h2><p>Bu bölümün kullanılabilir bir ders planına ulaşılamadı.</p></div>
        )}
        <aside className="card pad">
          <h2>2026 yerleştirmesi</h2>
          <dl className="kv n">
            <dt>Üniversite</dt><dd>{new Set(list.map((p) => p.dept.uni)).size}</dd>
            <dt>Program</dt><dd>{list.length}</dd>
            <dt>Kontenjan</dt><dd>{num(list.reduce((n, p) => n + p.quota, 0))}</dd>
            <dt>En öndeki sıra</dt><dd>{ranked.length ? num(ranked[0].rank!) : "yok"}</dd>
            <dt>En gerideki sıra</dt><dd>{ranked.length ? num(ranked.at(-1)!.rank!) : "yok"}</dd>
          </dl>
          <ListLink query={`?bolum=${f.slug}`} className="btn">Üniversiteleri listele</ListLink>
          <NearList title="En öndekiler" programs={ranked.slice(0, 5)} />
        </aside>
      </main>
    </>
  );
}
