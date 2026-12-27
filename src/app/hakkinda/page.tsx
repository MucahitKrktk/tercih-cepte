import type { Metadata } from "next";
import { PlainTitle } from "@/components/PlainTitle";
import { coverage as c } from "@/lib/site";

export const metadata: Metadata = { title: "Hakkında", description: "Tercih Cepte nedir, kim hazırladı; sıra, puan, ders planı, kadro ve akreditasyon verileri nereden geldi, neler eksik." };

export default function AboutPage() {
  return (
    <>
      <PlainTitle title="Hakkında" />
      <main id="main" className="wrap about-page">
        <section className="card pad text" id="uygulama">
        <h2>Uygulama hakkında</h2>
        <p>Tercih Cepte, Türkiye’deki bilgisayar, yazılım ve ilgili mühendislik bölümlerini üniversite adayları için bir araya getirir. Başarı sıralarına, ders planlarına ve akademisyenlere aynı yerden bakabilir, bölümleri karşılaştırabilirsin.</p>
        <p>Resmî bir kurumun sitesi değildir. Tercihini yapmadan önce ÖSYM kılavuzunu kontrol et.</p>
        <p>Bilgi için: <a className="link" href="mailto:mucahitkrktk.20@gmail.com">mucahitkrktk.20@gmail.com</a></p>
        <p>© 2026 Mücahit Karakütük</p>
        </section>
        <section className="card pad text" id="veri">
        <h2>Veri hakkında</h2>
        <h3>Nereden geldi?</h3>
        <p><b>Puan ve kontenjan.</b> ÖSYM’nin 2026 yerleştirme sonuçları, {c.programs} tercih kodu.</p>
        <p><b>Başarı sırası.</b> YÖK Atlas. {c.programs} kodun {c.ranked} tanesinde var. Kontenjanı dolmayan {c.unfilled} ve kimsenin yerleşmediği {c.empty} kodda sıra oluşmadı. 2023, 2024 ve 2025 verileri de oradan.</p>
        <p><b>Ders planı.</b> Üniversitelerin kendi sayfaları, Aralık 2026. {c.departments} bölüm sayfasının {c.plans} tanesinde var.</p>
        <p><b>Akademik kadro.</b> YÖK Akademik, Aralık 2026, {c.staff} bölüm. Yalnızca ad, unvan ve çalışma alanı gösterilir.</p>
        <p><b>Üniversite künyesi.</b> YÖK, YÖKAK ve üniversitelerin iletişim sayfaları, Aralık 2026.</p>
        <p><b>Yöneticiler.</b> Rektörler YÖK’ten, dekanlar ve bölüm başkanları üniversitelerin kendi sayfalarından, Aralık 2026. {c.departments} bölümün {c.deans} tanesinde dekan, {c.heads} tanesinde bölüm başkanı var; kalanlara ulaşılamadı. Görevi vekâleten yürütenler de yazılır.</p>
        <p><b>Akreditasyon.</b> MÜDEK, ABET, ASIIN ve ACQUIN kayıtları, {c.accredited} bölüm. Yalnızca belirtilen dildeki program için geçerlidir.</p>
        <h3>Bilmen gerekenler</h3>
        <p>Başarı sırası, 2026’da o programa en son yerleşen adayın sırasıdır. Gelecek yıl aynı olacağı anlamına gelmez.</p>
        <p>Derslerin konusu ders adlarından otomatik ayrıldı, tek tük yanlış olabilir. Seçmeli dersler bu hesaba katılmadı.</p>
        <p>Aynı üniversitede iki fakültede açılan bölümler ayrı sayfadadır. Bir fakültenin ders planı ve kadrosu öbüründe gösterilmez.</p>
        <p>Yazdığın başarı sırası ve karşılaştırma listen yalnızca kendi cihazında durur.</p>
        </section>
      </main>
    </>
  );
}
