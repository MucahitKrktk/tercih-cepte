"use client";
import { useMemo, useState } from "react";
import { fullFamily } from "@/lib/data";
import { counts, EMPTY, KEYS, OPTIONS, type Filters, type Key } from "@/lib/filters";
import { fold } from "@/lib/format";
import { RankRange } from "./RankFilter";

const TITLES: Record<Key, string> = { family: "Bölüm", city: "Şehir", type: "Üniversite türü", fee: "Ücret ve burs", lang: "Öğretim dili" };
const SHORT = 6;
/** Kısa listenin sırası sabittir: kutu işaretlenince seçenekler yer değiştirmesin. KKTC şehirleri "Üniversite türü"nden topluca seçilebildiği için sonda. */
const TOP = Object.fromEntries(KEYS.map((k) => {
  const size = counts(EMPTY, 0, k);
  return [k, [...OPTIONS[k]].sort((a, b) => Number(a.startsWith("KKTC,")) - Number(b.startsWith("KKTC,")) || (size[b] ?? 0) - (size[a] ?? 0))];
})) as Record<Key, string[]>;

export const optionLabel = (key: Key, value: string) => (key === "family" ? fullFamily(value) : value);

interface Props { filters: Filters; rank: number; onChange: (patch: Partial<Filters>) => void }
type PanelProps = Props & { onRange: (range: { min: number; max: number }) => void };

export function FilterPanel({ filters, rank, onChange, onRange }: PanelProps) {
  const [shown, setShown] = useState(false);
  const chosen = KEYS.reduce((n, k) => n + filters[k].length, filters.min || filters.max ? 1 : 0);
  return (
    <div className="filters">
      <button type="button" className="btn light toggle" aria-expanded={shown} aria-controls="filters" onClick={() => setShown(!shown)}>
        {shown ? "Filtreleri kapat" : chosen ? `Filtrele (${chosen} seçili)` : "Filtrele"}
      </button>
      <div id="filters" className={"card groups" + (shown ? " shown" : "")}>
        <fieldset>
          <legend>Başarı sırası aralığı</legend>
          <RankRange min={filters.min} max={filters.max} onRange={onRange} />
        </fieldset>
        {KEYS.map((key) => <Group key={key} name={key} filters={filters} rank={rank} onChange={onChange} />)}
      </div>
    </div>
  );
}

function Group({ name, filters, rank, onChange }: Props & { name: Key }) {
  const [all, setAll] = useState(false);
  const [find, setFind] = useState("");
  const count = useMemo(() => counts(filters, rank, name), [filters, rank, name]);
  const chosen = filters[name];
  const options = OPTIONS[name];

  let list = options;
  if (options.length > SHORT) {
    list = all ? options.filter((v) => fold(v).includes(fold(find.trim()))) : TOP[name].filter((v, i) => i < SHORT || chosen.includes(v));
  }
  return (
    <fieldset>
      <legend>{TITLES[name]}</legend>
      {all && name === "city" && <input type="search" aria-label="Şehir ara" placeholder="Şehir ara" value={find} onChange={(e) => setFind(e.target.value)} />}
      <div className={all && name === "city" ? "long" : undefined}>
        {list.map((v) => (
          <label key={v} className={count[v] || chosen.includes(v) ? undefined : "none"}>
            <input
              type="checkbox" checked={chosen.includes(v)}
              onChange={(e) => onChange({ [name]: e.target.checked ? [...chosen, v] : chosen.filter((x) => x !== v) })}
            />
            <span>{name === "family" ? v.replace(/ ve$/, "") : v}</span>
            <span className="n">{count[v] ?? 0}</span>
          </label>
        ))}
        {!list.length && <p className="gray small">Böyle bir şehir yok.</p>}
      </div>
      {options.length > SHORT && (
        <button type="button" className="link" aria-expanded={all} onClick={() => { setAll(!all); setFind(""); }}>
          {all ? "Daha az göster" : `Tümünü göster (${options.length})`}
        </button>
      )}
    </fieldset>
  );
}
