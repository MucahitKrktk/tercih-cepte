"use client";
import { useState } from "react";
import { akts } from "@/lib/format";
import type { Course, Plan } from "@/lib/types";

const Item = ([name, credit]: Course, i: number) => <li key={i}><span>{name}</span><b className="n">{credit ? akts(credit) : "–"}</b></li>;

export function Curriculum({ plan }: { plan: Plan }) {
  const [year, setYear] = useState(1);
  return (
    <>
      <div className="years" role="group" aria-label="Sınıf">
        {[1, 2, 3, 4].map((y) => <button key={y} type="button" aria-pressed={y === year} onClick={() => setYear(y)}>{y}. sınıf</button>)}
      </div>
      <div className="terms">
        {plan.terms.slice(2 * year - 2, 2 * year).map((term, i) => {
          const main = term.courses.filter((c) => !c[3]);
          const summer = term.courses.filter((c) => c[3]);
          return (
            <div key={i}>
              <h3>{2 * year - 1 + i}. dönem<span>AKTS</span></h3>
              <ul>
                {main.map(Item)}
                {term.electives > 0 && <li className="gray"><span>Seçmeli ders ({term.electives} seçenek)</span></li>}
                {!term.courses.length && !term.electives && <li className="gray">Kaynakta ders yok</li>}
              </ul>
              {summer.length > 0 && <><h4>Yaz dönemi</h4><ul>{summer.map(Item)}</ul></>}
            </div>
          );
        })}
      </div>
    </>
  );
}
