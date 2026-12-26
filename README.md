# Tercih Cepte

Türkiye'deki bilgisayar ve ilgili mühendislik programlarının 2026 sıraları, ders planları, kadroları ve akreditasyonları. Next.js ile düz HTML olarak üretilir, sunucu ve veritabanı gerekmez.

Yayındaki site: https://mucahitkrktk.github.io/tercih-cepte/

## Çalıştırma

```bash
npm install
npm run dev        # geliştirme: http://localhost:3000
npm run build      # siteyi out/ klasörüne üretir
npm run preview    # üretilen siteyi gösterir: http://localhost:4173
```

`out/` klasörü olduğu gibi herhangi bir statik barındırma hizmetine yüklenebilir. Site alan adının kökünde değil bir alt yolda duracaksa derlerken yol verilir: `BASE_PATH=/tercih-cepte npm run build`.

`main` dalına gönderilen her değişiklik `.github/workflows/yayin.yml` ile test edilir, derlenir ve GitHub Pages'te yayımlanır.

## Veriyi yenileme

Veri hattı (`../data-pipeline`) bu depoda değildir; aşağıdaki komut yalnızca projenin tamamı varken çalışır.

```bash
npm run data       # ../data-pipeline/output → src/data/*.json
npm run build
```

Betik (`../data-pipeline/08_build_site_data.py`) eşleşmeyen kayıt ya da beklenmeyen değer görürse yazmadan durur. `src/data` dosyaları elle düzenlenmez.

## Testler

```bash
python3 ../data-pipeline/test_site_data.py
npm test
npm run build && npm run e2e    # bilgisayarda kurulu Chrome'u kullanır
```

## Dosyalar

- `src/lib/filters.ts`: filtreler, sıralama, adres çubuğu
- `src/lib/device.ts`: yalnızca cihazda duran bilgiler (sıra, karşılaştırma)
- `src/lib/families.ts`: 9 bölümün açıklamaları
- `src/app`: sayfalar, `src/components`: parçaları
