import { matcher, REGULAR } from "./data";
import { FAMILIES } from "./families";
import { slugify } from "./format";
import type { Department, Program } from "./types";

export type Sort = "sira" | "ad";
export type Key = "family" | "faculty" | "city" | "type" | "fee" | "lang";
/** Her grupta birden çok seçim yapılabilir; boş liste "hepsi" demektir */
export interface Filters extends Record<Key, string[]> {
  /** 2026 başarı sırası aralığı, uçlar dahil; 0 "sınır yok" demektir */
  min: number;
  max: number;
  q: string;
  sort: Sort;
}

export const EMPTY: Filters = { family: [], faculty: [], city: [], type: [], fee: [], lang: [], min: 0, max: 0, q: "", sort: "sira" };

const VALUE: Record<Key, (p: Program) => string> = {
  family: (p) => p.dept.family,
  faculty: (p) => p.dept.faculty,
  city: (p) => p.dept.city,
  type: (p) => p.dept.type,
  fee: (p) => (p.fee === "Devlet" ? "Ücretsiz" : p.fee),
  lang: (p) => p.lang,
};

export const OPTIONS: Record<Key, string[]> = {
  family: FAMILIES.map((f) => f.name),
  faculty: [...new Set(REGULAR.map(VALUE.faculty))].sort((a, b) => a.localeCompare(b, "tr")),
  city: [...new Set(REGULAR.map(VALUE.city))].sort((a, b) => a.localeCompare(b, "tr")),
  type: ["Devlet", "Vakıf", "KKTC", "Yurt dışı"],
  fee: ["Ücretsiz", "Burslu", "%50 İndirimli", "%25 İndirimli", "Ücretli"],
  lang: ["Türkçe", "İngilizce", "Almanca", "Fransızca"],
};

const PARAM: Record<Key, string> = { family: "bolum", faculty: "fakulte", city: "sehir", type: "tur", fee: "burs", lang: "dil" };
export const KEYS = Object.keys(PARAM) as Key[];
const slugOf = (key: Key, value: string) => (key === "family" ? FAMILIES.find((f) => f.name === value)!.slug : slugify(value));

export function toQuery(f: Filters): string {
  const parts = KEYS.filter((k) => f[k].length).map((k) => `${PARAM[k]}=${f[k].map((v) => slugOf(k, v)).join(",")}`);
  if (f.min || f.max) parts.push(`sira=${f.min || ""}-${f.max || ""}`);
  if (f.q) parts.push("ara=" + encodeURIComponent(f.q));
  if (f.sort !== "sira") parts.push("sirala=" + f.sort);
  return parts.length ? "?" + parts.join("&") : "";
}

/** Tanınmayan değerler atlanır: eski ya da elle yazılmış bir bağlantı sayfayı bozmaz. */
export function fromQuery(search: string): Filters {
  const p = new URLSearchParams(search);
  const values = (k: Key) => {
    const wanted = (p.get(PARAM[k]) ?? "").split(",");
    return OPTIONS[k].filter((v) => wanted.includes(slugOf(k, v)));
  };
  const [, a, b] = /^(\d{0,7})-(\d{0,7})$/.exec(p.get("sira") ?? "") ?? [];
  const [min, max] = [Number(a ?? 0), Number(b ?? 0)];
  return {
    ...(min && max && min > max ? { min: max, max: min } : { min, max }),
    family: values("family"), faculty: values("faculty"), city: values("city"), type: values("type"), fee: values("fee"), lang: values("lang"),
    q: (p.get("ara") ?? "").slice(0, 80),
    sort: p.get("sirala") === "ad" ? "ad" : "sira",
  };
}

export const isFiltered = (f: Filters) => toQuery({ ...f, sort: "sira" }) !== "";

/** Listedeki bir kart: bir bölüm ve onun filtreye uyan programları, sırası en önde olandan başlayarak */
export interface Entry { dept: Department; programs: Program[] }

/**
 * `rank` verilirse yalnızca 2026'da o sırayla girilebilen programlar kalır:
 * son yerleşenin sırası geride olanlar ve kontenjanı dolmayanlar.
 */
const passes = (f: Filters, rank: number, except?: Key) => {
  const matches = matcher(f.q);
  // Sırası oluşmayan program hiçbir aralığa girmez
  const inRange = (r: number | null) => (!f.min && !f.max) || (r !== null && r >= f.min && (!f.max || r <= f.max));
  return (p: Program) =>
    inRange(p.rank) &&
    KEYS.every((k) => k === except || !f[k].length || f[k].includes(VALUE[k](p))) && !(rank && p.rank !== null && p.rank < rank) && matches(p.dept);
};

export function search(f: Filters, rank: number): Entry[] {
  const found = new Map<Department, Program[]>();
  for (const p of REGULAR.filter(passes(f, rank))) found.set(p.dept, [...(found.get(p.dept) ?? []), p]);
  const byName = (a: Entry, b: Entry) => a.dept.uni.localeCompare(b.dept.uni, "tr") || a.dept.family.localeCompare(b.dept.family, "tr");
  const order = (p: Program) => p.rank ?? 1e9;
  return [...found]
    .map(([dept, programs]) => ({ dept, programs: programs.sort((a, b) => order(a) - order(b)) }))
    .sort((a, b) => (f.sort === "ad" ? 0 : order(a.programs[0]) - order(b.programs[0])) || byName(a, b));
}

/** Seçeneğin yanındaki sayı: işaretlenirse o gruptan kaç bölüm gelir. Grubun kendi seçimi hesaba katılmaz. */
export function counts(f: Filters, rank: number, key: Key): Record<string, number> {
  const found: Record<string, Set<Department>> = {};
  for (const p of REGULAR.filter(passes(f, rank, key))) (found[VALUE[key](p)] ??= new Set()).add(p.dept);
  return Object.fromEntries(Object.entries(found).map(([v, set]) => [v, set.size]));
}
