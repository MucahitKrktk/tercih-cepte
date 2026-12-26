"use client";
import { useMemo, useSyncExternalStore } from "react";
import { BY_CODE } from "./data";
import { parseRank } from "./format";
import type { Program } from "./types";

/** Yalnızca bu cihazda duran bilgiler: adayın sırası ve karşılaştırma listesi. */
const RANK = "tercihcepte.sira";
const COMPARE = "tercihcepte.karsilastir";
export const MAX_COMPARE = 3;

const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function read(key: string): string {
  if (memory.has(key)) return memory.get(key)!;
  let value = "";
  try {
    value = localStorage.getItem(key) ?? "";
  } catch {
    // Gizli sekmede saklama kapalı olabilir; o zaman yalnızca bellekte tutulur
  }
  memory.set(key, value);
  return value;
}

function write(key: string, value: string) {
  memory.set(key, value);
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch {
    // yukarıdakiyle aynı
  }
  listeners.forEach((f) => f());
}

function subscribe(listener: () => void) {
  const other = (e: StorageEvent) => {
    if (e.key === null) memory.clear();
    else memory.delete(e.key);
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", other);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", other);
  };
}

const useStored = (key: string) => useSyncExternalStore(subscribe, () => read(key), () => "");

/** "a,b,c" → tanınan ve tekrarsız ilk üç kod */
export const readCodes = (raw: string): string[] => [...new Set(raw.split(","))].filter((c) => BY_CODE.has(c)).slice(0, MAX_COMPARE);

export const useRank = () => parseRank(useStored(RANK));
export const setRank = (n: number) => write(RANK, n ? String(n) : "");

export function useCompare(): Program[] {
  const raw = useStored(COMPARE);
  return useMemo(() => readCodes(raw).map((c) => BY_CODE.get(c)!), [raw]);
}
/** Üç program varken dördüncü eklenirse en eskisi çıkar */
export const toggled = (codes: string[], code: string) => (codes.includes(code) ? codes.filter((c) => c !== code) : [...codes, code].slice(-MAX_COMPARE));
export const toggleCompare = (code: string) => write(COMPARE, toggled(readCodes(read(COMPARE)), code).join(","));
export const removeCompare = (code: string) => write(COMPARE, readCodes(read(COMPARE)).filter((c) => c !== code).join(","));
export const clearCompare = () => write(COMPARE, "");
