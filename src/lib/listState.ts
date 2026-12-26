"use client";
import { useSyncExternalStore } from "react";

/** Listenin adresi, uzunluğu ve konumu. Bölüm sayfasından dönünce aynı yerden devam etmek için bellekte tutulur. */
export const PAGE = 20;
export const listMemory = { query: "", limit: PAGE, y: 0, restore: false };

/** Listenin adresi; site alt yolda duruyorsa onu da içerir */
const HOME = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/";
export const atHome = () => window.location.pathname === HOME;

const listeners = new Set<() => void>();
let pending: string | null = null;

/** Next adresi yeni sayfa çizildikten sonra değiştirir; `pending` ilk çizimin de doğru filtreyle olmasını sağlar. */
const snapshot = () => (atHome() ? window.location.search : (pending ?? ""));

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

export const useListQuery = () => useSyncExternalStore(subscribe, snapshot, () => "");

export function setListQuery(query: string) {
  listMemory.query = query;
  window.history.replaceState(null, "", HOME + query);
  listeners.forEach((f) => f());
}

/** Listeye gitmeden önce çağrılır. `query` verilmezse kalınan yere dönülür. Gidilecek adresi verir. */
export function prepareList(query?: string): string {
  if (query === undefined) {
    listMemory.restore = true;
  } else {
    Object.assign(listMemory, { query, limit: PAGE, y: 0, restore: false });
  }
  pending = listMemory.query;
  return "/" + pending;
}
