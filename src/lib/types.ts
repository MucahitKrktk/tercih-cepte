export type Subject = "P" | "M" | "D" | "Y" | "U" | "F" | "G" | "X";
/** [konu, AKTS, yüzde] */
export type MixRow = [Subject, number, number];
export type UniType = "Devlet" | "Vakıf" | "KKTC" | "Yurt dışı";

export interface Department {
  slug: string;
  uni: string;
  family: string;
  faculty: string;
  /** Aynı üniversitede iki fakültede açılıyor; adının yanında fakültesi de yazılır */
  split: boolean;
  city: string;
  type: UniType;
  mix: MixRow[] | null;
  plan: "ok" | "partial" | "none";
  teachers: number | null;
  rector: string;
  /** Üniversitenin sayfasında bulunamadıysa boş */
  dean: string | null;
  head: string | null;
}

export interface Program {
  code: string;
  dept: Department;
  rank: number | null;
  score: number | null;
  lang: string;
  fee: string;
  quota: number;
  placed: number;
  /** 2023, 2024, 2025 */
  past: [number | null, number | null, number | null];
  special: string | null;
  accr: string | null;
  abroad: boolean;
}

/** [ad, AKTS, konu, yaz dönemi mi] */
export type Course = [string, number, Subject, 0 | 1];
export interface Term { courses: Course[]; electives: number }
export interface Plan { terms: Term[]; summer: boolean; note: string | null; url: string | null; mix: MixRow[] }
export interface Accreditation { agency: string; language: string; until: string | null; url: string | null }
/** [ad, çalışma alanları] */
export type Person = [string, string[]];
/** Sırayla profesör, doçent, doktor öğretim üyesi, öğretim görevlisi, araştırma görevlisi */
export type Staff = Person[][];
export interface Details {
  website: string | null;
  founded: number | null;
  /** Program koduna göre 2023, 2024, 2025: [taban puan, kontenjan]. Sıralar Program.past içinde */
  history: Record<string, [number | null, number | null][]>;
  phone: string;
  email: string | null;
  address: string;
  staff: Staff | null;
  accr: Accreditation[];
  plan: Plan | null;
}
export interface FamilyStats {
  plans: number;
  mix: MixRow[];
  courses: [string, number][];
  /** [konu, kaç planda zorunlu]; sıra bütün bölümlerde aynıdır */
  topics: [string, number][];
}
