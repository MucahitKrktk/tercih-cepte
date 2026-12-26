import Link from "next/link";
import { variant } from "@/lib/data";
import { num } from "@/lib/format";
import type { Program } from "@/lib/types";

export function NearList({ title, programs }: { title: string; programs: Program[] }) {
  if (!programs.length) return null;
  return (
    <div className="near">
      <h2>{title}</h2>
      {programs.map((p) => (
        <Link key={p.code} href={`/program/${p.dept.slug}/`} prefetch={false}>
          <b className="n">{num(p.rank!)}</b>
          <span>
            <span className="uni">{p.dept.uni}</span>
            <br />
            <span className="gray small">{variant(p)}, {p.dept.city}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
