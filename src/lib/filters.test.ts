import { describe, expect, it } from "vitest";
import families from "@/data/families.json";
import { DEPARTMENTS, REGULAR } from "./data";
import { readCodes, toggled } from "./device";
import { counts, EMPTY, fromQuery, isFiltered, OPTIONS, search, toQuery, type Filters } from "./filters";
import { FAMILIES } from "./families";
import { PROFILES } from "./profiles";
import { fold, num, parseRank, score } from "./format";

const f = (x: Partial<Filters>): Filters => ({ ...EMPTY, ...x });

describe("yazım", () => {
  it("sayıları Türkçe yazar", () => {
    expect(num(70217)).toBe("70.217");
    expect(score(443.2)).toBe("443,20");
  });
  it("aramada büyük, küçük ve noktalı harfi ayırmaz", () => {
    expect(fold("ISPARTA")).toBe(fold("ısparta"));
    expect(fold("İstanbul")).toBe("istanbul");
  });
  it("sıra kutusuna yazılanı okur", () => {
    expect(parseRank("70.000")).toBe(70000);
    expect(parseRank("  70 bin")).toBe(70);
    expect(parseRank("abc")).toBe(0);
    expect(parseRank("0")).toBe(0);
    expect(parseRank("99999999999999999999")).toBe(9_999_999);
  });
});

describe("filtre", () => {
  const unis = (x: Partial<Filters>, rank = 0) => new Set(search(f(x), rank).map((e) => e.dept.uni));
  it("bölüm başına bir kart verir", () => {
    const list = search(EMPTY, 0);
    expect(new Set(list.map((e) => e.dept)).size).toBe(list.length);
    expect(list).toHaveLength(new Set(REGULAR.map((p) => p.dept)).size);
    expect(list[0]).toMatchObject({ programs: [{ rank: 182 }, {}], dept: { uni: "İstanbul Medipol Üniversitesi" } });
  });
  it("sıralar; sırası olmayan sonda", () => {
    const list = search(EMPTY, 0);
    const empty = list.findIndex((e) => e.programs[0].rank === null);
    expect(list.slice(empty).every((e) => e.programs.every((p) => p.rank === null))).toBe(true);
    expect(search(f({ sort: "ad" }), 0)[0].dept.uni).toBe("Abdullah Gül Üniversitesi");
  });
  it("aynı grupta birden çok seçim birleşir, gruplar birlikte daraltır", () => {
    const size = (x: Partial<Filters>) => search(f(x), 0).length;
    expect(size({ city: ["İstanbul", "Ankara"] })).toBe(size({ city: ["İstanbul"] }) + size({ city: ["Ankara"] }));
    expect(size({ family: ["Bilgisayar", "Yazılım"] })).toBe(size({ family: ["Bilgisayar"] }) + size({ family: ["Yazılım"] }));
    const both = search(f({ city: ["İstanbul", "Ankara"], family: ["Bilgisayar", "Yazılım"], type: ["Devlet"] }), 0);
    expect(both.length).toBeGreaterThan(0);
    expect(both.every((e) => ["İstanbul", "Ankara"].includes(e.dept.city) && ["Bilgisayar", "Yazılım"].includes(e.dept.family) && e.dept.type === "Devlet")).toBe(true);
  });
  it("seçeneğin yanındaki sayı, tek başına işaretlenince gelen bölüm sayısıdır", () => {
    const x = f({ family: ["Yazılım"], city: ["Ankara"] });
    const city = counts(x, 70000, "city");
    for (const v of ["İstanbul", "Ankara", "İzmir"]) expect(city[v] ?? 0, v).toBe(search({ ...x, city: [v] }, 70000).length);
  });
  it("üniversite adıyla arar", () => {
    expect(unis({ q: "KOÇ " })).toEqual(new Set(["Koç Üniversitesi", "Muğla Sıtkı Koçman Üniversitesi"]));
    expect(unis({ q: "koc" })).toContain("Kocaeli Üniversitesi");
    expect(unis({ q: "ISPARTA" }).size).toBeGreaterThan(0);
    expect(unis({ q: "teknik istanbul" })).toContain("İstanbul Teknik Üniversitesi");
    expect(unis({ q: "yokboyle" }).size).toBe(0);
  });
  it("her seçenek en az bir bölüm bulur", () => {
    for (const [key, values] of Object.entries(OPTIONS)) for (const v of values) expect(search(f({ [key]: [v] }), 0).length, v).toBeGreaterThan(0);
  });
  it("kartta yalnızca filtreye uyan programlar var", () => {
    const tobb = (x: Partial<Filters>) => search(f({ q: "tobb", family: ["Bilgisayar"], ...x }), 0)[0].programs.map((p) => p.rank);
    expect(tobb({})).toEqual([5244, 51456, 139395]);
    expect(tobb({ fee: ["Burslu"] })).toEqual([5244]);
    expect(tobb({ fee: ["Burslu", "Ücretli"] })).toEqual([5244, 139395]);
  });
});

describe("sıra aralığı", () => {
  const ranks = (x: Partial<Filters>, rank = 0) => search(f(x), rank).flatMap((e) => e.programs.map((p) => p.rank));
  it("uçlar dahil, yalnızca aralıktaki programlar kalır; sırası olmayanlar girmez", () => {
    const all = REGULAR.map((p) => p.rank).filter((r) => r !== null);
    expect(ranks({ min: 50000, max: 100000 }).sort()).toEqual(all.filter((r) => r >= 50000 && r <= 100000).sort());
    expect(ranks({ min: 182, max: 520 }).sort()).toEqual([182, 520]);
  });
  it("tek uç da yeter", () => {
    expect(ranks({ max: 1000 }).every((r) => r !== null && r <= 1000)).toBe(true);
    expect(ranks({ min: 250000 }).every((r) => r !== null && r >= 250000)).toBe(true);
  });
  it("adayın sırasıyla ve seçenek sayılarıyla birlikte çalışır", () => {
    expect(Math.min(...ranks({ min: 50000, max: 100000 }, 70000).map(Number))).toBe(70217);
    const x = f({ min: 50000, max: 100000 });
    expect(counts(x, 0, "city")["Ankara"]).toBe(search({ ...x, city: ["Ankara"] }, 0).length);
  });
  it("adresten okunur; ters yazılan düzelir, bozuk olan atlanır", () => {
    expect(toQuery(f({ min: 50000 }))).toBe("?sira=50000-");
    expect(fromQuery("?sira=-100000")).toEqual(f({ max: 100000 }));
    expect(fromQuery("?sira=90000-5000")).toEqual(f({ min: 5000, max: 90000 }));
    for (const bad of ["abc", "-", "5", "1-2-3", "999999999-"]) expect(fromQuery("?sira=" + bad), bad).toEqual(EMPTY);
  });
});

describe("başarı sırası", () => {
  it("yalnızca 2026'da o sırayla girilebilenler kalır", () => {
    const list = search(EMPTY, 70000);
    expect(list.every((e) => e.programs.every((p) => p.rank === null || p.rank >= 70000))).toBe(true);
    expect(list[0].programs[0].rank).toBe(70217);
    expect(list.length).toBeLessThan(search(EMPTY, 0).length);
  });
  it("son yerleşenle aynı sıra yeter, bir geride kalan yetmez", () => {
    expect(search(EMPTY, 182)[0].programs[0].rank).toBe(182);
    expect(search(EMPTY, 183).some((e) => e.programs.some((p) => p.rank === 182))).toBe(false);
  });
  it("çok büyük sırada kontenjanı dolmayanlar kalır", () => {
    const list = search(EMPTY, 9_999_999);
    expect(list.length).toBeGreaterThan(0);
    expect(list.every((e) => e.programs.every((p) => p.rank === null))).toBe(true);
  });
});

describe("adres", () => {
  it("filtre → adres → filtre aynı kalır, virgüllü şehir bozulmaz", () => {
    const x = f({ family: ["Yazılım", "Bilgisayar Bilimleri ve"], faculty: ["Mühendislik Fakültesi", "Mühendislik-Mimarlık Fakültesi"], city: ["İstanbul", "KKTC, Girne"], type: ["Yurt dışı"], fee: ["Burslu", "%50 İndirimli"], lang: ["İngilizce"], min: 5000, max: 90000, q: "koç & sabancı ", sort: "ad" });
    expect(toQuery(x)).toContain("sehir=istanbul,kktc-girne");
    expect(fromQuery(toQuery(x))).toEqual(x);
    expect(toQuery(EMPTY)).toBe("");
  });
  it("tanınmayan değeri atlar, kalanını uygular", () => {
    expect(fromQuery("?sehir=atlantis,istanbul&bolum=yok&sirala=hız")).toEqual(f({ city: ["İstanbul"] }));
    expect(fromQuery("?%E0%A4%A&&=")).toEqual(EMPTY);
  });
  it("yalnızca sıralama değişince filtreli sayılmaz", () => {
    expect(isFiltered(f({ sort: "ad" }))).toBe(false);
    expect(isFiltered(f({ q: "koç" }))).toBe(true);
  });
});

describe("karşılaştırma listesi", () => {
  const [a, b, c, d] = REGULAR.map((p) => p.code);
  it("bozuk kaydı ve tanınmayan kodu atlar", () => {
    expect(readCodes("")).toEqual([]);
    expect(readCodes("{bozuk")).toEqual([]);
    expect(readCodes([a, a, "999", b, c, d].join(","))).toEqual([a, b, c]);
  });
  it("dördüncü eklenince en eskisi çıkar", () => {
    expect(toggled([a, b, c], d)).toEqual([b, c, d]);
    expect(toggled([a, b], a)).toEqual([b]);
  });
});

describe("veri", () => {
  it("her bölümün açıklaması var", () => {
    expect(FAMILIES.map((x) => x.name).sort()).toEqual(Object.keys(families).sort());
    expect(DEPARTMENTS.every((x) => FAMILIES.some((y) => y.name === x.family))).toBe(true);
  });
});

describe("bölüm tanıtımları", () => {
  it("her bölümün tanıtımı var ve yalnızca var olan bölümlere gönderir", () => {
    const names = FAMILIES.map((f) => f.name);
    expect(Object.keys(PROFILES).sort()).toEqual([...names].sort());
    for (const [name, p] of Object.entries(PROFILES)) {
      for (const other of [p.against, ...p.versus.map((v) => v[0])]) {
        expect(names, name).toContain(other);
        expect(other).not.toBe(name);
      }
    }
  });
});
