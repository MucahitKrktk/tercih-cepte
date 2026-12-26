export const num = (n: number) => n.toLocaleString("tr-TR");
export const score = (n: number) => n.toFixed(2).replace(".", ",");
export const akts = (n: number) => String(Math.round(n * 10) / 10).replace(".", ",");

const MAP: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
/** Aramada "ISPARTA", "ısparta" ve "isparta" aynı sayılsın diye */
export const fold = (s: string) => s.toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, (c) => MAP[c]);
/** Türkçe harfleri korur, yalnızca büyük/küçük ve i/ı farkını siler */
export const foldCase = (s: string) => s.toLocaleLowerCase("tr").replace(/[ıâîû]/g, (c) => MAP[c]);
export const slugify = (s: string) => fold(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const MAX_RANK = 9_999_999;
/** Kutuya yazılandan sırayı okur. 0 "sıra girilmedi" demektir. */
export const parseRank = (s: string) => Math.min(MAX_RANK, Number(s.replace(/\D/g, "").slice(0, 12)) || 0);
