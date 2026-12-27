"use client";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { DEPARTMENTS } from "@/lib/data";
import { setRank, useRank } from "@/lib/device";
import { EMPTY, fromQuery, isFiltered, KEYS, search, toQuery, type Filters, type Sort } from "@/lib/filters";
import { num } from "@/lib/format";
import { atHome, listMemory, PAGE, setListQuery, useListQuery } from "@/lib/listState";
import { FilterPanel, optionLabel } from "./FilterPanel";
import { Header } from "./Header";
import { ProgramCard } from "./ProgramCard";
import { OwnRank } from "./RankFilter";

const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const rangeText = ({ min, max }: Filters) =>
  min && max ? `Sıra ${num(min)} – ${num(max)}` : min ? `Sıra en az ${num(min)}` : `Sıra en çok ${num(max)}`;

export function ProgramList() {
  const query = useListQuery();
  const filters = useMemo(() => fromQuery(query), [query]);
  // Aynı anda biri geçerlidir; aralık içeren bir bağlantı açılınca adayın kayıtlı sırası karışmaz
  const ranged = filters.min > 0 || filters.max > 0;
  const saved = useRank();
  const rank = ranged ? 0 : saved;
  const [limit, setLimitState] = useState(() => listMemory.limit);
  const list = useMemo(() => search(filters, rank), [filters, rank]);

  const setLimit = (n: number) => setLimitState((listMemory.limit = n));
  const update = (patch: Partial<Filters>) => {
    setListQuery(toQuery({ ...filters, ...patch }));
    setLimit(PAGE);
  };
  const changeRank = (n: number) => {
    setRank(n);
    setLimit(PAGE);
  };
  const clear = () => {
    changeRank(0);
    update({ ...EMPTY, sort: filters.sort });
  };

  useClientLayoutEffect(() => {
    if (listMemory.restore) window.scrollTo(0, listMemory.y);
    listMemory.restore = false;
    listMemory.query = atHome() ? window.location.search : listMemory.query;
    const save = () => { listMemory.y = window.scrollY; };
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, []);

  const chips = [
    ...(rank ? [{ text: `Sıran ${num(rank)}`, remove: () => changeRank(0) }] : []),
    ...(ranged ? [{ text: rangeText(filters), remove: () => update({ min: 0, max: 0 }) }] : []),
    ...KEYS.flatMap((k) => filters[k].map((v) => ({ text: optionLabel(k, v), remove: () => update({ [k]: filters[k].filter((x) => x !== v) }) }))),
  ];

  return (
    <>
      <div className="band">
        <Header />
        <div className="wrap finder">
          <h1>Bilgisayar, yazılım ve ilgili mühendislik bölümlerini keşfedin</h1>
          <p>{DEPARTMENTS.length} bölümün başarı sırası, ders planı ve akademisyenleri tek yerde.</p>
          <div className="searchbar">
            <label>
              Üniversite
              <input type="search" placeholder="Adını yaz, örneğin Hacettepe" maxLength={80} value={filters.q} onChange={(e) => update({ q: e.target.value })} />
            </label>
            <label>
              Kendi başarı sıran
              <OwnRank rank={rank} onRank={(n) => { changeRank(n); if (ranged) update({ min: 0, max: 0 }); }} />
            </label>
          </div>
        </div>
      </div>
      <main id="main" className="wrap layout">
        <FilterPanel
          filters={filters} rank={rank} onChange={update}
          onRange={(range) => { if (range.min || range.max) changeRank(0); update(range); }}
        />
        <div>
          <div className="bar">
            <h2 aria-live="polite">{list.length} bölüm</h2>
            <label className="sort">
              Sırala
              <select value={filters.sort} onChange={(e) => update({ sort: e.target.value as Sort })}>
                <option value="sira">Başarı sırasına göre</option>
                <option value="ad">Üniversite adına göre</option>
              </select>
            </label>
          </div>
          {(chips.length > 0 || isFiltered(filters)) && (
            <div className="chips">
              {chips.map((c) => <button key={c.text} type="button" aria-label={`Kaldır: ${c.text}`} onClick={c.remove}>{c.text}<i aria-hidden="true" /></button>)}
              <button type="button" className="link" onClick={clear}>Hepsini temizle</button>
            </div>
          )}
          {rank > 0 && list.length > 0 && <p className="note">2026’da {num(rank)}. sırayla girilebilen bölümler. Bu yıl sıralar değişebilir.</p>}
          {ranged && list.length > 0 && <p className="note">2026’da son yerleşenin sırası bu aralıkta olan bölümler. Kontenjanı dolmayanlar burada görünmez.</p>}
          {!list.length && <p className="card pad">Bu seçimlere uyan bölüm yok. Bir filtreyi kaldır.</p>}
          <ul className="programs">{list.slice(0, limit).map((e) => <ProgramCard key={e.dept.slug} {...e} />)}</ul>
          {list.length > limit && <button type="button" className="btn light more" onClick={() => setLimit(limit + PAGE)}>Daha fazla göster</button>}
        </div>
      </main>
    </>
  );
}
