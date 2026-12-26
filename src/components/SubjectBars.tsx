import type { CSSProperties } from "react";
import { SUBJECTS } from "@/lib/families";
import { akts } from "@/lib/format";
import type { MixRow, Subject } from "@/lib/types";

const percent = (v: number) => (v < 1 ? "%1’den az" : "%" + Math.round(v));

interface Props {
  mix: MixRow[];
  limit?: number;
  wide?: boolean;
  /** Verilirse çubuklar düğme olur ve AKTS gösterir */
  onPick?: (s: Subject) => void;
  picked?: Subject | null;
}

export function SubjectBars({ mix, limit = 8, wide, onPick, picked }: Props) {
  const max = Math.max(...mix.map((r) => r[2]));
  return (
    <div className={"bars" + (wide ? " wide" : "")}>
      {mix.slice(0, limit).map(([key, sum, share]) => {
        const body = (
          <>
            <span>{SUBJECTS[key]}</span>
            <span className="n">{onPick ? akts(sum) : percent(share)}</span>
            <i style={{ "--v": (share / max) * 100 + "%" } as CSSProperties} />
          </>
        );
        return onPick ? (
          <button key={key} type="button" aria-pressed={picked === key} onClick={() => onPick(key)}>{body}</button>
        ) : (
          <div key={key}>{body}</div>
        );
      })}
    </div>
  );
}
