import raw from "@/data/list.json";
import { fold, foldCase } from "./format";
import type { Department, Program } from "./types";

type RawProgram = Omit<Program, "dept"> & { d: number };
const { departments, programs } = raw as unknown as { departments: Department[]; programs: RawProgram[] };

export const DEPARTMENTS = departments;
export const PROGRAMS: Program[] = programs.map(({ d, ...p }) => ({ ...p, dept: departments[d] }));
export const BY_CODE = new Map(PROGRAMS.map((p) => [p.code, p]));
/** KKTC uyruklu ve M.T.O.K. kontenjanları dışındakiler */
export const REGULAR = PROGRAMS.filter((p) => !p.special);

export const fullFamily = (family: string) => family + " Mühendisliği";
/** "Bilgisayar Mühendisliği, Teknoloji Fakültesi" */
export const deptTitle = (d: Department) => fullFamily(d.family) + (d.split ? ", " + d.faculty : "");
const searchText = new Map(departments.map((d) => {
  const text = `${d.uni} ${d.city} ${fullFamily(d.family)} ${d.split ? d.faculty : ""}`;
  return [d, { exact: foldCase(text), loose: fold(text) }];
}));
/** "koç" yalnızca Koç'u, "koc" Kocaeli'yi de bulur. */
export function matcher(query: string): (d: Department) => boolean {
  const words = foldCase(query).split(/\s+/).filter(Boolean).map((w) => ({ w, exact: /[çğöşü]/.test(w) }));
  return (d) => words.every(({ w, exact }) => searchText.get(d)![exact ? "exact" : "loose"].includes(w));
}

export const variant = (p: Program) => `${p.lang}, ${p.fee.toLocaleLowerCase("tr")}`;
/** Sıra neden yok */
export const reason = (p: Program) => (p.placed ? "Kontenjan dolmadı" : "Yerleşen yok");

export const byRank = (a: Program, b: Program) =>
  (a.rank ?? 1e9) - (b.rank ?? 1e9) || (b.score ?? 0) - (a.score ?? 0);
