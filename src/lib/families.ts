export interface Family { name: string; short: string; slug: string; text: string }

const family = (name: string, slug: string, text: string): Family => ({ name, short: name.replace(/ ve$/, ""), slug, text });

export const FAMILIES: Family[] = [
  family("Bilgisayar", "bilgisayar", "Bilgisayar sistemlerinin tamamını ele alır: yazılım, donanım, ağlar. En geniş ve en yaygın bölüm."),
  family("Yazılım", "yazilim", "Yazılımın tasarlanması, geliştirilmesi, test edilmesi ve bakımı üzerine yoğunlaşır. Donanım dersi daha azdır."),
  family("Yapay Zeka ve Veri", "yapay-zeka-ve-veri", "Büyük veriyi işlemeyi ve veriden öğrenen sistemler kurmayı birlikte ele alır."),
  family("Yapay Zeka", "yapay-zeka", "Makine öğrenmesi, dil ve görüntü işleme gibi öğrenen sistemlere odaklanır."),
  family("Bilişim Sistemleri", "bilisim-sistemleri", "Kurumların bilgi sistemlerini kurmayı ve yönetmeyi öğretir. Yazılım ile işletme arasında durur."),
  family("Siber Güvenlik", "siber-guvenlik", "Ağların, sistemlerin ve verinin saldırılara karşı korunmasını konu alır."),
  family("Adli Bilişim", "adli-bilisim", "Dijital delillerin bulunmasını, incelenmesini ve raporlanmasını öğretir."),
  family("Bilgisayar Bilimleri ve", "bilgisayar-bilimleri", "Algoritma ve hesaplama kuramını mühendislik uygulamasıyla birleştirir."),
  family("Veri", "veri", "Verinin toplanması, saklanması, işlenmesi ve çözümlenmesi üzerinedir."),
];

/** Bundan az plan varsa bölümün geneli hakkında konuşulmaz */
export const ENOUGH_PLANS = 4;

export const familyOf = (name: string) => FAMILIES.find((f) => f.name === name)!;

export const SUBJECTS = {
  P: "Programlama ve yazılım",
  M: "Matematik",
  D: "Donanım, ağ, güvenlik",
  Y: "Yapay zeka ve veri",
  U: "Proje ve staj",
  F: "Fizik ve fen",
  G: "Dil ve genel kültür",
  X: "Diğer",
} as const;
