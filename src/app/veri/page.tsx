import type { Metadata } from "next";
import { PlainTitle } from "@/components/PlainTitle";
import { coverage as c } from "@/lib/site";

export const metadata: Metadata = { title: "Veri hakkında", description: "Sıra, puan, ders planı, kadro ve akreditasyon verileri nereden geldi, neler eksik." };

export default function DataPage() {
  return (
    <>
      <PlainTitle title="Veri hakkında" />
      <main id="main" className="wrap"><div className="card pad text">
        <h2>Nereden geldi?</h2>
        <p><b>Puan ve kontenjan.</b> ÖSYM’nin 2026 yerleştirme sonuçları, {c.programs} tercih kodu.</p>
        <p><b>Başarı sırası.</b> YÖK Atlas. {c.programs} kodun {c.ranked} tanesinde var. Kontenjanı dolmayan {c.unfilled} ve kimsenin yerleşmediği {c.empty} kodda sıra oluşmadı.</p>
        <p><b>Ders planı.</b> Üniversitelerin kendi sayfaları, Aralık 2026. {c.departments} bölüm sayfasının {c.plans} tanesinde var.</p>
        <p><b>Akademik kadro.</b> YÖK Akademik, Aralık 2026, {c.staff} bölüm. Yalnızca ad, unvan ve çalışma alanı gösterilir.</p>
        <p><b>Üniversite künyesi.</b> YÖK, YÖKAK ve üniversitelerin iletişim sayfaları, Aralık 2026.</p>
        <p><b>Akreditasyon.</b> MÜDEK, ABET, ASIIN ve ACQUIN kayıtları, {c.accredited} bölüm. Yalnızca belirtilen dildeki program için geçerlidir.</p>
        <h2>Bilmen gerekenler</h2>
        <p>Başarı sırası, 2026’da o programa en son yerleşen adayın sırasıdır. Gelecek yıl aynı olacağı anlamına gelmez.</p>
        <p>Derslerin konusu ders adlarından otomatik ayrıldı, tek tük yanlış olabilir. Seçmeli dersler bu hesaba katılmadı.</p>
        <p>Aynı üniversitede iki fakültede açılan bölümler ayrı sayfadadır. Bir fakültenin ders planı ve kadrosu öbüründe gösterilmez.</p>
        <p>Yazdığın başarı sırası ve karşılaştırma listen yalnızca kendi cihazında durur.</p>
      </div></main>
    </>
  );
}
