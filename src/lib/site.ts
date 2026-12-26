import "server-only";
import rawDetails from "@/data/details.json";
import rawFamilies from "@/data/families.json";
import { byRank, DEPARTMENTS, PROGRAMS, REGULAR } from "./data";
import type { Department, Details, FamilyStats, Program } from "./types";

/** Yalnızca derlemede kullanılır; ders planları bu dosya sayesinde tarayıcıya topluca gitmez. */
export const DETAILS = rawDetails as unknown as Record<string, Details>;
export const FAMILY_STATS = rawFamilies as unknown as Record<string, FamilyStats>;

/** Önce genel kontenjanlar, sonra özel olanlar */
export const programsOf = (d: Department): Program[] =>
  PROGRAMS.filter((p) => p.dept === d).sort((a, b) => Number(!!a.special) - Number(!!b.special) || byRank(a, b));

/** Aynı bölümde sırası en yakın olan başka üniversiteler */
export function nearest(p: Program, count: number): Program[] {
  if (!p.rank) return [];
  const seen = new Set([p.dept]);
  return REGULAR.filter((x) => x.rank && x.dept.family === p.dept.family)
    .sort((a, b) => Math.abs(a.rank! - p.rank!) - Math.abs(b.rank! - p.rank!))
    .filter((x) => !seen.has(x.dept) && seen.add(x.dept))
    .slice(0, count)
    .sort(byRank);
}

export const coverage = {
  programs: PROGRAMS.length,
  ranked: PROGRAMS.filter((p) => p.rank).length,
  unfilled: PROGRAMS.filter((p) => !p.rank && p.placed).length,
  empty: PROGRAMS.filter((p) => !p.rank && !p.placed).length,
  departments: DEPARTMENTS.length,
  plans: DEPARTMENTS.filter((d) => d.plan !== "none").length,
  staff: Object.values(DETAILS).filter((d) => d.staff).length,
  accredited: DEPARTMENTS.filter((d) => DETAILS[d.slug].accr.length).length,
};
