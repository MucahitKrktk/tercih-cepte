"use client";
import { useSyncExternalStore, type ReactNode } from "react";

export interface Tab { id: string; title: string; content: ReactNode }

const listeners = new Set<() => void>();
const subscribe = (f: () => void) => {
  listeners.add(f);
  window.addEventListener("hashchange", f);
  return () => { listeners.delete(f); window.removeEventListener("hashchange", f); };
};
const hash = () => window.location.hash.slice(1);

/** Seçili sekme adreste durur, böylece "ders planı" bağlantısı paylaşılabilir. */
export function Tabs({ tabs, aside }: { tabs: Tab[]; aside: ReactNode }) {
  const id = useSyncExternalStore(subscribe, hash, () => "");
  const open = tabs.find((t) => t.id === id) ?? tabs[0];
  const pick = (t: Tab) => {
    window.history.replaceState(window.history.state, "", "#" + t.id);
    listeners.forEach((f) => f());
  };
  return (
    <>
      <div className="tabs">
        <div className="wrap" role="group" aria-label="Sayfanın bölümleri">
          {tabs.map((t) => <button key={t.id} type="button" aria-pressed={t === open} onClick={() => pick(t)}>{t.title}</button>)}
        </div>
      </div>
      <main id="main" className="wrap two">
        <div>{tabs.map((t) => <section key={t.id} hidden={t !== open} aria-label={t.title}>{t.content}</section>)}</div>
        {aside}
      </main>
    </>
  );
}
