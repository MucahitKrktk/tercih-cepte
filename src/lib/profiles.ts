export interface Profile {
  /** Genel bakışta adayı karşılayan cümle: "… merak ediyorsan" */
  hook: string;
  about: string[];
  /** [iş, bir cümlelik açıklaması] */
  jobs: [string, string][];
  fits: string[];
  hard: string[];
  /** Ders farkı tablosunda karşısına konan bölüm */
  against: string;
  /** Karıştırılan bölümler: [bölüm, farkı] */
  versus: [string, string][];
}

/**
 * Bölümlerin elle yazılan tanıtımı; anahtar families.ts'teki addır.
 * Bilgisayar, yazılım, bilişim sistemleri ve siber güvenlik tanımlarında ACM/IEEE Computing Curricula 2020'den yararlanıldı;
 * ders bilgileri sitedeki ders planlarına dayanır.
 * Maaş ve işe girme oranı yazılmaz: güvenilir kaynağı yok.
 */
export const PROFILES: Record<string, Profile> = {
  "Bilgisayar": {
    hook: "Bilgisayarın hem içini hem yazılımını merak ediyorsan",
    about: [
      "Bilgisayarı bütün olarak öğrenirsin: işlemci ve devreler nasıl çalışır, işletim sistemi onları nasıl yönetir, bilgisayarlar birbiriyle nasıl konuşur, üstünde çalışan program nasıl yazılır.",
      "En geniş bölüm budur. Hangi alana yöneleceğini üniversitede seçmek istiyorsan kapıların çoğunu açık tutar; karşılığında elektronik gibi hiç kullanmayabileceğin dersler de alırsın.",
    ],
    jobs: [
      ["Yazılım geliştirici", "Web, mobil ve masaüstü uygulamaları yazar. Mezunların en çok yöneldiği iş."],
      ["Gömülü sistem mühendisi", "Araba, beyaz eşya, savunma sanayisi gibi yerlerde cihazın içindeki yazılımı yazar."],
      ["Sistem ve ağ mühendisi", "Şirketlerin sunucularını ve ağlarını kurar, ayakta tutar."],
      ["Veri veya yapay zeka mühendisi", "Seçmeli dersler ya da yüksek lisansla yönelinir."],
      ["Araştırmacı", "Üniversitede ya da Ar-Ge merkezlerinde çalışır."],
    ],
    fits: ["Matematikle aran iyiyse", "Bir şeyin nasıl çalıştığını en alttan öğrenmek hoşuna gidiyorsa", "Hangi alanda çalışacağına henüz karar vermediysen"],
    hard: ["Yalnızca kod yazmak istiyorsan elektronik ve devre dersleri uzun gelebilir", "Matematik ve fizik ilk iki yılda yoğundur"],
    against: "Yazılım",
    versus: [
      ["Yazılım", "Orada donanım azalır; yerine yazılımın planlanması, test edilmesi ve ekip işi gelir. Mezunlar yazılım işlerinde çoğunlukla aynı ilanlara başvurur."],
      ["Yapay Zeka ve Veri", "Orada elektronik ve ağ dersleri büyük ölçüde kalkar, yerini makine öğrenmesi alır. Daha dar ama daha derindir."],
    ],
  },
  "Yazılım": {
    hook: "Uygulama ve program geliştirmek istediğinden eminsen",
    about: [
      "Bir yazılımın baştan sona nasıl yapıldığını öğrenirsin: ne isteniyor, nasıl tasarlanmalı, nasıl yazılıp test edilmeli, yıllarca nasıl ayakta tutulmalı.",
      "Kod yazmak işin bir parçasıdır. Ders planlarında gereksinim çıkarma, mimari, test ve proje yönetimi de vardır; çünkü büyük yazılımlar ekiple yapılır.",
    ],
    jobs: [
      ["Yazılım geliştirici", "Web, mobil, oyun ya da kurumsal uygulamalar yazar."],
      ["Test ve kalite mühendisi", "Hataları kullanıcıdan önce bulur, testleri otomatikleştirir."],
      ["Yazılım mimarı", "Deneyim kazandıktan sonra büyük sistemlerin yapısına karar verir."],
      ["İş analisti", "Müşterinin istediğini yazılım ekibinin anlayacağı hâle getirir."],
      ["Proje veya ürün yöneticisi", "Neyin ne zaman yapılacağını planlar, ekibi yönetir."],
    ],
    fits: ["Program yazmayı denediysen ve sevdiysen", "Bir ürünü ortaya çıkarmak hoşuna gidiyorsa", "Ekip çalışmasına yatkınsan"],
    hard: ["Belge yazmak, test etmek ve plan yapmak da işin parçasıdır", "Donanımla uğraşmak istiyorsan bu dersler azdır"],
    against: "Bilgisayar",
    versus: [
      ["Bilgisayar", "Orada planların çoğunda elektronik, mikroişlemci ve ağ dersleri de zorunludur. Daha geniştir ama yazılım mühendisliğinin yöntemlerine daha az yer verir."],
      ["Bilişim Sistemleri", "Orada yazılımın kendisinden çok, bir kurumda ne işe yarayacağı öne çıkar."],
    ],
  },
  "Yapay Zeka ve Veri": {
    hook: "Veriden sonuç çıkaran ve öğrenen sistemler ilgini çekiyorsa",
    about: [
      "Bilgisayara örneklerden öğrenmeyi öğretirsin; bunun için gereken veriyi toplamayı, temizlemeyi ve işlemeyi de. Makine öğrenmesi, derin öğrenme ve büyük veri planların çoğunda zorunludur.",
      "Temeli matematik, istatistik ve programlamadır. Hazır yapay zeka araçlarını kullanmayı değil, onların nasıl yapıldığını öğrenirsin.",
    ],
    jobs: [
      ["Veri bilimci", "Veriden örüntü çıkarır, tahmin modelleri kurar."],
      ["Makine öğrenmesi mühendisi", "Modeli çalışan bir ürüne dönüştürür."],
      ["Veri mühendisi", "Verinin toplandığı ve işlendiği altyapıyı kurar."],
      ["Yazılım geliştirici", "Programlama dersleri bu işe de hazırlar."],
    ],
    fits: ["Olasılık ve istatistik seni korkutmuyorsa", "Sayılardan anlam çıkarmayı seviyorsan", "Alanını şimdiden seçtiğinden eminsen"],
    hard: ["Matematik dersleri ilk iki yılda yoğundur, sonraki derslerin çoğu onun üstüne kurulur", "Araştırma ağırlıklı işlerde yüksek lisans sık istenir"],
    against: "Bilgisayar",
    versus: [
      ["Yapay Zeka", "Çok benzerler. Burada büyük veri ve veri madenciliği daha çok planda zorunlu; yine de addan çok, üniversitenin ders planına bak."],
      ["Bilgisayar", "Daha geniştir. Yapay zekaya oradan da seçmeli derslerle yönelebilirsin."],
    ],
  },
  "Yapay Zeka": {
    hook: "Görüntüyü, dili ve sesi anlayan programları merak ediyorsan",
    about: [
      "Örneklerden öğrenen programlar yapmayı öğrenirsin: bir fotoğraftakini tanıyan, bir metni anlayan, bir sonraki adımı tahmin eden sistemler.",
      "Makine öğrenmesi incelediğimiz bütün planlarda zorunludur. Temeli matematik, istatistik ve programlamadır.",
    ],
    jobs: [
      ["Makine öğrenmesi mühendisi", "Öğrenen modelleri kurar ve ürüne yerleştirir."],
      ["Görüntü işleme mühendisi", "Kameradan gelen görüntüyü yorumlayan sistemler yapar; sağlık, otomotiv ve savunmada kullanılır."],
      ["Doğal dil işleme mühendisi", "Metin ve konuşmayla çalışan sistemler geliştirir."],
      ["Yazılım geliştirici", "Programlama dersleri bu işe de hazırlar."],
    ],
    fits: ["Matematiği seviyorsan", "Deneyip yanılmaktan sıkılmıyorsan", "Alanını şimdiden seçtiğinden eminsen"],
    hard: ["Matematik dersleri ilk iki yılda yoğundur, sonraki derslerin çoğu onun üstüne kurulur", "Araştırma ağırlıklı işlerde yüksek lisans sık istenir"],
    against: "Bilgisayar",
    versus: [
      ["Yapay Zeka ve Veri", "Çok benzerler. Orada büyük veri ve veri madenciliği daha çok planda zorunlu; yine de addan çok, üniversitenin ders planına bak."],
      ["Bilgisayar", "Daha geniştir. Yapay zekaya oradan da seçmeli derslerle yönelebilirsin."],
    ],
  },
  "Bilişim Sistemleri": {
    hook: "Teknolojiyi de işletmeyi de seviyorsan",
    about: [
      "Bir kurumun bilgiyle nasıl çalıştığını öğrenirsin: satış, stok, müşteri kaydı gibi işlerin hangi sistemle yürüyeceğini, o sistemin nasıl kurulup geliştirileceğini.",
      "Yazılım ile işletmenin arasında durur. Programlama öğrenirsin, yanında işletme ve kurumsal sistem dersleri alırsın.",
    ],
    jobs: [
      ["İş veya sistem analisti", "Kurumun ihtiyacını belirler, yazılım ekibine aktarır."],
      ["Kurumsal yazılım (ERP) danışmanı", "Şirketlere stok, muhasebe, üretim gibi işleri yürüten sistemleri kurar."],
      ["Veri analisti", "Kurumun verisinden karar vermeye yarayan raporlar çıkarır."],
      ["Yazılım geliştirici", "Programlama dersleri bu işe de hazırlar."],
    ],
    fits: ["İnsanlarla konuşmak ve sorun çözmek hoşuna gidiyorsa", "Şirketlerin nasıl işlediğini merak ediyorsan", "Bütün gün yalnız kod yazmak istemiyorsan"],
    hard: ["Üniversiteler arasında ders planı çok değişir, tek tek bakman gerekir", "Teknik derinlik istiyorsan Bilgisayar veya Yazılım daha uygundur"],
    against: "Bilgisayar",
    versus: [
      ["Yazılım", "Orada yazılımın nasıl yapılacağı, burada kurumda ne işe yarayacağı öne çıkar."],
      ["Bilgisayar", "Orada donanım ve sistem dersleri fazladır, işletme tarafı azdır."],
    ],
  },
  "Siber Güvenlik": {
    hook: "Sistemlerin nasıl kırıldığını ve korunduğunu merak ediyorsan",
    about: [
      "Bilgisayarları, ağları ve veriyi saldırıya karşı korumayı öğrenirsin. Bir sistemi koruyabilmek için önce nasıl çalıştığını bilmen gerekir; bu yüzden donanım, işletim sistemi ve ağ dersleri yoğundur.",
      "Üstüne şifreleme ve güvenlik dersleri gelir.",
    ],
    jobs: [
      ["Güvenlik analisti", "Saldırıları izler, olay çıkınca müdahale eder. Vardiyalı çalışma olabilir."],
      ["Sızma testi uzmanı", "Kurumun izniyle sisteme saldırıp açıklarını bulur."],
      ["Güvenlik mühendisi", "Ağın ve sistemlerin güvenli kurulmasını sağlar."],
      ["Güvenlik ve uyum uzmanı", "Kurumun yasa ve standartlara uymasını denetler."],
    ],
    fits: ["Bir şeyin açığını bulmak hoşuna gidiyorsa", "Ayrıntıya dikkat ediyorsan", "Sürekli yeni şey öğrenmekten yorulmuyorsan"],
    hard: ["Filmlerdeki gibi değildir; rapor yazmak ve kayıt incelemek çok yer tutar", "Donanım ve ağ dersleri çoğu bölümden fazladır"],
    against: "Bilgisayar",
    versus: [
      ["Bilgisayar", "Daha geniştir. Güvenliğe oradan da seçmeli dersler ve sertifikalarla geçilebilir."],
      ["Adli Bilişim", "Siber güvenlik saldırıyı önlemeye çalışır; adli bilişim olay olduktan sonra delili bulup inceler."],
    ],
  },
  "Adli Bilişim": {
    hook: "Bilişim suçlarını çözmek ilgini çekiyorsa",
    about: [
      "Bilgisayar, telefon ve ağlardaki izleri bulmayı, silinen veriyi kurtarmayı ve bunları mahkemede geçerli olacak biçimde raporlamayı öğrenirsin.",
      "Bilgisayar dersleriyle hukuk derslerini birlikte alırsın.",
    ],
    jobs: [
      ["Adli bilişim uzmanı", "Kolluk birimlerinde, adli kurumlarda ya da özel şirketlerde dijital delil inceler."],
      ["Siber olay inceleme uzmanı", "Bir saldırının nasıl olduğunu ortaya çıkarır."],
      ["Bilgi güvenliği uzmanı", "Bankalarda ve büyük kurumlarda sistemleri denetler."],
    ],
    fits: ["Sabırla iz sürmeyi seviyorsan", "Hukuka da ilgin varsa", "Düzenli ve titiz çalışıyorsan"],
    hard: ["Rahatsız edici içeriklerle karşılaşılabilen bir iştir", "Kamuda çalışmak istiyorsan ilanların bu bölümü kabul edip etmediğine önceden bak"],
    against: "Bilgisayar",
    versus: [
      ["Siber Güvenlik", "Siber güvenlik saldırıyı önlemeye çalışır; adli bilişim olay olduktan sonra delili bulup inceler."],
      ["Bilgisayar", "Daha geniştir, hukuk dersi yok denecek kadar azdır."],
    ],
  },
  "Bilgisayar Bilimleri ve": {
    hook: "İşin kuramını, algoritmaları seviyorsan",
    about: [
      "Bilgisayarla neyin, ne kadar hızlı çözülebileceğini öğrenirsin. Algoritmalar, veri yapıları ve programlama dilleri ağırlıktadır; donanım geri plandadır.",
      "Yurt dışında yaygın olan “computer science” geleneğine yakındır.",
    ],
    jobs: [
      ["Yazılım geliştirici", "Web, mobil ve kurumsal uygulamalar yazar."],
      ["Algoritma geliştirici", "Hız ve verim isteyen sorunlara çözüm üretir."],
      ["Araştırmacı", "Üniversitede ya da Ar-Ge merkezlerinde çalışır."],
    ],
    fits: ["Matematik ve mantık sorularını seviyorsan", "Yurt dışında okumayı düşünüyorsan"],
    hard: ["Kuramsal dersler soyut gelebilir", "Yurt dışındaki bir diploma için denklik koşullarını YÖK’ten kontrol etmen gerekir"],
    against: "Bilgisayar",
    versus: [["Bilgisayar", "Orada donanım ve elektronik dersleri daha fazladır. Türkiye’deki bilgisayar mühendisliği planları algoritma derslerini de içerir."]],
  },
  "Veri": {
    hook: "Verinin nasıl toplanıp işlendiğini merak ediyorsan",
    about: [
      "Büyük miktarda veriyi toplayan, saklayan ve kullanılır hâle getiren sistemler kurmayı öğrenirsin.",
      "Temeli programlama, veritabanı ve istatistiktir.",
    ],
    jobs: [
      ["Veri mühendisi", "Verinin toplandığı ve işlendiği altyapıyı kurar."],
      ["Veri analisti", "Veriden karar vermeye yarayan raporlar çıkarır."],
      ["Veritabanı uzmanı", "Verinin güvenli ve hızlı saklanmasını sağlar."],
    ],
    fits: ["Düzen kurmayı seviyorsan", "Programlama ve istatistikle aran iyiyse", "Yurt dışında okumayı düşünüyorsan"],
    hard: ["Yurt dışındaki bir diploma için denklik koşullarını YÖK’ten kontrol etmen gerekir"],
    against: "Bilgisayar",
    versus: [["Yapay Zeka ve Veri", "Orada veriden öğrenen sistemler öne çıkar. Türkiye’de veri alanı çoğunlukla bu adla okutulur."]],
  },
};
