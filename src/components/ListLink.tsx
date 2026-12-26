"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { prepareList, setListQuery } from "@/lib/listState";

/** Listeye götürür. `query` verilmezse adayın bıraktığı filtre ve konuma döner. */
export function ListLink({ query, className, current, children }: { query?: string; className?: string; current?: boolean; children: ReactNode }) {
  const router = useRouter();
  const here = usePathname() === "/";
  const go = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    if (here) {
      if (query !== undefined) setListQuery(query);
      window.scrollTo(0, 0);
    } else {
      router.push(prepareList(query), { scroll: query !== undefined });
    }
  };
  return (
    <Link href={"/" + (query ?? "")} className={className} aria-current={current ? "page" : undefined} onClick={go}>
      {children}
    </Link>
  );
}
