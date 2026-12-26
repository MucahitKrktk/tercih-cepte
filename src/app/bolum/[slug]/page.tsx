import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ListLink } from "@/components/ListLink";
import { NearList } from "@/components/NearList";
import { SubjectBars } from "@/components/SubjectBars";
import { byRank, fullFamily, REGULAR } from "@/lib/data";
import { ENOUGH_PLANS, FAMILIES, familyOf } from "@/lib/families";
import { num } from "@/lib/format";
import { PROFILES } from "@/lib/profiles";
import { FAMILY_STATS, topicGap } from "@/lib/site";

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

/** Az sayıda planda yüzde yanıltır, sayı yazılır */
const share = (n: number, plans: number) => (plans < 20 ? `${n} / ${plans}` : `%${Math.round((n / plans) * 100)}`);

function Gap({ family, against }: { family: string; against: string }) {
  const [a, b] = [FAMILY_STATS[family], FAMILY_STATS[against]];
  const { more, less } = topicGap(family, against);
  const rows = (title: string, list: typeof more) => list.length > 0 && (
    <tbody>
      <tr><th colSpan={3} scope="rowgroup" className="group">{title}</th></tr>
      {list.map((r) => <tr key={r.title}><th scope="row">{r.title}</th><td><b>{share(r.here, a.plans)}</b></td><td className="gray">{share(r.there, b.plans)}</td></tr>)}
    </tbody>
  );
  return (
    <div className="card pad">
      <h2>{fullFamily(against)} ile ders farkı</h2>
      <p className="gray small intro">Konunun zorunlu olduğu ders planları. {a.plans} {family} ve {b.plans} {against} planı sayıldı.</p>
      <div className="scroll">
        <table className="num">
          <thead><tr><th>Konu</th><th>{family}</th><th>{against}</th></tr></thead>
          {rows("Burada daha çok", more)}
          {rows("Burada daha az", less)}
        </table>
      </div>
    </div>
  );
}

export default async function FamilyPage(props: Props) {
  const f = await find(props);
  const stats = FAMILY_STATS[f.name];
  const p = PROFILES[f.name];
  const list = REGULAR.filter((x) => x.dept.family === f.name).sort(byRank);
  const ranked = list.filter((x) => x.rank);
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
        <section>
          <div className="card pad prose">
            <h2>Ne öğrenirsin?</h2>
            {p.about.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="card pad">
            <h2>Mezunlar ne iş yapar?</h2>
            <dl className="jobs">{p.jobs.map(([job, text]) => <div key={job}><dt>{job}</dt><dd>{text}</dd></div>)}</dl>
          </div>
          <div className="card pad">
            <h2>Sana göre mi?</h2>
            <div className="suits">
              <div><h3>Uygun olabilir</h3><ul>{p.fits.map((t) => <li key={t}>{t}</li>)}</ul></div>
              <div><h3>Önceden bil</h3><ul>{p.hard.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </div>
          </div>
          <div className="card pad">
            <h2>Karıştırılan bölümler</h2>
            <dl className="jobs one">
              {p.versus.map(([name, text]) => <div key={name}><dt><Link className="link" href={`/bolum/${familyOf(name).slug}/`}>{fullFamily(name)}</Link></dt><dd>{text}</dd></div>)}
            </dl>
          </div>
          {stats.plans >= ENOUGH_PLANS && <Gap family={f.name} against={p.against} />}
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
          <p className="gray small">Bilgisayar, yazılım, bilişim sistemleri ve siber güvenlik tanımlarında <a className="link" href="https://www.acm.org/binaries/content/assets/education/curricula-recommendations/cc2020.pdf">ACM/IEEE Computing Curricula 2020</a> raporundan yararlanıldı. Ders bilgileri üniversitelerin ders planlarından. İşler örnektir; aynı işe farklı bölümlerden de girilebilir.</p>
        </section>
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
