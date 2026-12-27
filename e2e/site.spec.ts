import { expect, test, type Page } from "@playwright/test";
import list from "../src/data/list.json" with { type: "json" };

const slugs = list.departments.map((d) => d.slug);
const errors = new WeakMap<Page, string[]>();

test.beforeEach(({ page }) => {
  const found: string[] = [];
  errors.set(page, found);
  page.on("pageerror", (e) => found.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") found.push(m.text()); });
});
test.afterEach(({ page }) => { expect(errors.get(page)).toEqual([]); });

const total = (page: Page) => page.locator(".bar h2");
const rows = (page: Page) => page.locator(".program");

test("filtrele, bölüme gir, aynı yere dön", async ({ page }) => {
  await page.goto("./");
  await expect(rows(page)).toHaveCount(20);
  const all = await total(page).textContent();
  await page.getByRole("checkbox", { name: /^İstanbul/ }).check();
  await page.getByRole("checkbox", { name: /^Ankara/ }).check();
  await page.getByRole("checkbox", { name: /^Bilgisayar \d/ }).check();
  await page.getByRole("checkbox", { name: /^Yazılım/ }).check();
  await expect(page).toHaveURL(/\/\?bolum=bilgisayar,yazilim&sehir=ankara,istanbul$|\/\?bolum=bilgisayar,yazilim&sehir=istanbul,ankara$/);
  await expect(page.locator(".chips button")).toHaveCount(5);
  await page.getByRole("button", { name: "Kaldır: Ankara" }).click();
  await expect(page.getByRole("checkbox", { name: /^Ankara/ })).not.toBeChecked();
  await expect(page).toHaveURL(/\/\?bolum=bilgisayar,yazilim&sehir=istanbul$/);
  await expect(total(page)).not.toHaveText(all!);
  await page.getByLabel("Kendi başarı sıran").fill("70000");
  await expect(page.locator(".note")).toHaveText("2026’da 70.000. sırayla girilebilen bölümler. Bu yıl sıralar değişebilir.");
  await expect(page).toHaveURL(/sehir=istanbul$/); // sıra adrese yazılmaz
  const text = await total(page).textContent();

  await page.getByRole("button", { name: "Daha fazla göster" }).click();
  const count = await rows(page).count();
  expect(count).toBeGreaterThan(20);
  await rows(page).nth(30).scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  expect(y).toBeGreaterThan(1000);
  await rows(page).nth(30).getByRole("link").click();
  await expect(page).toHaveURL(/\/program\//);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);

  await page.getByRole("link", { name: "Listeye dön" }).click();
  await expect(page).toHaveURL(/sehir=istanbul$/);
  await expect(rows(page)).toHaveCount(count);
  expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThan(60);

  await page.reload();
  await expect(total(page)).toHaveText(text!);
  await expect(page.getByLabel("Kendi başarı sıran")).toHaveValue("70.000");
  await page.getByRole("button", { name: "Hepsini temizle" }).click();
  await expect(total(page)).toHaveText(all!);
  await expect(page.getByLabel("Kendi başarı sıran")).toHaveValue("");
});

test("tarayıcının geri düğmesi de filtreyi korur", async ({ page }) => {
  await page.goto("./?bolum=yazilim&tur=devlet");
  await expect(page.getByRole("checkbox", { name: /^Devlet/ })).toBeChecked(); // adres okunmadan sayı bütün liste içindir
  const text = await total(page).textContent();
  await rows(page).first().getByRole("link").click();
  await page.getByRole("button", { name: "Ders planı" }).click();
  await page.goBack();
  await expect(total(page)).toHaveText(text!);
  await expect(page.getByRole("checkbox", { name: /^Devlet/ })).toBeChecked();
});

test("üniversite adıyla ara, sonuç yoksa söyle", async ({ page }) => {
  await page.goto("./");
  await page.getByPlaceholder("Adını yaz").fill("koç ");
  await expect(page.getByPlaceholder("Adını yaz")).toHaveValue("koç ");
  await expect(rows(page).first()).toContainText("Koç Üniversitesi");
  await page.getByPlaceholder("Adını yaz").fill("yokboyle");
  await expect(page.getByText("Bu seçimlere uyan bölüm yok.")).toBeVisible();
});

test("fakülte filtresi bölümün üstünde ve ötekilerle birlikte çalışır", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".groups legend")).toHaveText(["Başarı sırası aralığı", "Fakülte", "Bölüm", "Şehir", "Üniversite türü", "Ücret ve burs", "Öğretim dili"]);
  const group = page.getByRole("group", { name: "Fakülte" });
  await group.getByRole("checkbox", { name: /^Teknoloji/ }).check();
  await page.getByRole("checkbox", { name: /^Ankara/ }).check();
  await expect(page).toHaveURL(/\?fakulte=teknoloji-fakultesi&sehir=ankara$/);
  await expect(rows(page)).toHaveCount(1);
  await expect(rows(page).first()).toContainText("Gazi Üniversitesi");
  await group.getByRole("button", { name: /^Tümünü göster/ }).click();
  await page.getByLabel("Fakülte ara").fill("elektrik");
  await group.getByRole("checkbox", { name: /^Elektrik-Elektronik/ }).check();
  await expect(page.getByRole("button", { name: "Kaldır: Elektrik-Elektronik Fakültesi" })).toBeVisible();
});

test("başarı sırası aralığı", async ({ page }) => {
  await page.goto("./");
  const all = await total(page).textContent();
  await page.getByLabel("Kendi başarı sıran").fill("70000");
  const own = await total(page).textContent();
  await page.getByLabel("En az başarı sırası").fill("100000");
  await page.getByLabel("En çok başarı sırası").fill("50000");
  await expect(total(page)).toHaveText(own!); // Uygula'ya basılmadan değişmez
  await page.getByRole("button", { name: "Uygula" }).click();
  await expect(page).toHaveURL(/sira=50000-100000$/);
  await expect(page.getByLabel("Kendi başarı sıran")).toHaveValue(""); // ikisi aynı anda geçerli olmaz
  await expect(page.getByLabel("En az başarı sırası")).toHaveValue("50.000"); // ters yazılan düzelir
  await expect(page.locator(".program .rank b").first()).toHaveText(/^5\d\.\d{3}/);
  await page.getByRole("button", { name: "Kaldır: Sıra 50.000 – 100.000" }).click();
  await expect(total(page)).toHaveText(all!);
  await expect(page.getByLabel("En az başarı sırası")).toHaveValue("");
  await page.getByLabel("En çok başarı sırası").fill("1000");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Kaldır: Sıra en çok 1.000" })).toBeVisible();
  await page.getByLabel("Kendi başarı sıran").fill("70000");
  await expect(total(page)).toHaveText(own!);
  await expect(page.getByLabel("En çok başarı sırası")).toHaveValue("");
});

test("kartta her programın sırası ayrı yazar", async ({ page }) => {
  await page.goto("./?bolum=bilgisayar&ara=tobb");
  const rank = page.locator(".program .rank").first();
  await expect(rank.locator("dl > div")).toHaveText(["Burslu5.244", "%50 İndirimli51.456", "Ücretli139.395"]);
  await page.getByRole("checkbox", { name: /^Burslu/ }).check();
  await expect(rank.locator("b")).toHaveText("5.244"); // tek program kalınca etiketsiz
  await expect(rank.locator("dl")).toHaveCount(0);
});

test("bütün şehirler açılır ve içinde aranır", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("group", { name: "Şehir" }).getByRole("button", { name: /^Tümünü göster/ }).click();
  await page.getByLabel("Şehir ara").fill("van");
  await page.getByRole("checkbox", { name: /^Van/ }).check();
  await page.getByRole("button", { name: "Daha az göster" }).click();
  await expect(page.getByRole("checkbox", { name: /^Van/ })).toBeChecked(); // seçili şehir gizlenmez
  await expect(rows(page).first()).toContainText("Van");
});

test("bölüm sayfası: künye, ders planı, akademisyenler", async ({ page }) => {
  await page.goto("./program/orta-dogu-teknik-bilgisayar-muhendislik-fakultesi/");
  const record = page.locator(".record");
  await expect(record).toContainText("Rektör");
  await expect(record).toContainText("1956");
  await page.getByRole("button", { name: "Akademisyenler" }).click();
  await expect(page.getByRole("heading", { name: "2026 sıra ve puan" })).toBeHidden();
  await expect(page.locator(".people").first()).toContainText("Ahmet Coşar");
  await expect(page.locator(".people").first()).toContainText("Veri Tabanı");
  await page.reload();
  await expect(page.getByText("Ahmet Coşar")).toBeVisible(); // sekme adreste durur
});

test("bozuk kayıt ve tanınmayan adres sayfayı bozmaz", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("tercihcepte.sira", "{bozuk");
    localStorage.setItem("tercihcepte.karsilastir", "1,2,{");
  });
  await page.goto("./?sehir=atlantis&bolum=yok&sirala=x");
  await expect(rows(page)).toHaveCount(20);
  await expect(page.locator(".tray")).toHaveCount(0);
});

test("karşılaştırma: ekle, paylaş, çıkar", async ({ page, browser }) => {
  await page.goto("./program/tobb-ekonomi-ve-teknoloji-bilgisayar/");
  await page.getByRole("button", { name: "Karşılaştırmaya ekle" }).first().click();
  await page.goto("./program/koc-bilgisayar/");
  await page.getByRole("button", { name: "Karşılaştırmaya ekle" }).first().click();
  await page.locator(".tray").getByRole("link", { name: "Karşılaştır" }).click();
  await expect(page.locator(".compare thead b")).toHaveText(["TOBB Ekonomi ve Teknoloji Üniversitesi", "Koç Üniversitesi"]);

  const other = await (await browser.newContext()).newPage(); // başka cihaz
  await other.goto(page.url() + ",999");
  await expect(other.locator(".compare thead b")).toHaveCount(2);

  await page.getByRole("button", { name: "Çıkar: Koç Üniversitesi" }).click();
  await expect(page.locator(".compare thead b")).toHaveCount(1);
  await page.getByRole("button", { name: /^Çıkar/ }).click();
  await expect(page.getByText("Henüz bölüm eklemedin.")).toBeVisible();
});

test("ders planı: sınıf değiştir, yaz dönemi", async ({ page }) => {
  await page.goto("./program/tobb-ekonomi-ve-teknoloji-bilgisayar/#ders-plani");
  await expect(page.getByRole("heading", { name: "Yaz dönemi" })).toBeVisible();
  await expect(page.getByText("Kombinatorik")).toBeVisible();
  await page.getByRole("button", { name: "4. sınıf" }).click();
  await expect(page.getByText("Bitirme Projesi")).toBeVisible();
});

test("bölüm sayfasından süzülmüş listeye gidilir", async ({ page }) => {
  await page.goto("./bolum/siber-guvenlik/");
  await page.getByRole("link", { name: "Üniversiteleri listele" }).click();
  await expect(page).toHaveURL(/\?bolum=siber-guvenlik$/);
  await expect(total(page)).toHaveText("5 bölüm");
});

test("olmayan sayfa", async ({ page }) => {
  await page.goto("./program/yok/");
  await expect(page.getByRole("heading", { name: "Bu sayfa yok" })).toBeVisible();
  errors.set(page, []); // Chrome 404 yanıtını hata olarak yazar
});

const PARTS = 4;
for (let part = 0; part < PARTS; part++)
  test(`bütün sayfalar telefonda taşmaz (${part + 1}/${PARTS})`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 390, height: 844 });
    const fixed = ["/", "/bolum/", "/hakkinda/", "/karsilastir/", "/karsilastir/?k=203190981,203190981", ...["bilgisayar", "yazilim", "yapay-zeka-ve-veri", "yapay-zeka", "bilisim-sistemleri", "siber-guvenlik", "adli-bilisim", "bilgisayar-bilimleri", "veri"].map((s) => `/bolum/${s}/`)];
    const paths = [...fixed, ...slugs.map((s) => `/program/${s}/`)].filter((_, i) => i % PARTS === part);
    const bad: string[] = [];
    for (const path of paths) {
      await page.goto("." + path);
      const problem = await page.evaluate(() => {
        document.querySelectorAll("section").forEach((s) => (s.hidden = false));
        return [document.documentElement.scrollWidth > innerWidth && "taşıyor", /undefined|NaN|Infinity|null/.exec(document.body.innerText)?.[0]].filter(Boolean).join();
      });
      if (problem) bad.push(`${path} ${problem}`);
    }
    expect(bad).toEqual([]);
  });

test("bölümleri tanıma: genel bakış → bölüm → karıştırılan bölüm", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("link", { name: "Bölümleri tanı" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hangi bölüm sana göre?");
  await expect(page.locator(".families li")).toHaveCount(9);
  await expect(page.locator(".families li").nth(6)).toContainText("Yalnızca Fırat Üniversitesi");
  await page.locator(".families").getByRole("link", { name: "Yazılım Mühendisliği" }).click();
  await expect(page).toHaveURL(/\/bolum\/yazilim\/$/);
  await expect(page.getByRole("row", { name: "Yazılım testi ve kalitesi %84 %1" })).toBeVisible();
  await page.locator(".jobs.one").getByRole("link", { name: "Bilgisayar Mühendisliği" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bilgisayar Mühendisliği");
  await page.goto("./bolum/adli-bilisim/"); // tek ders planından fark tablosu çıkarılmaz
  await expect(page.getByRole("heading", { name: "Mezunlar ne iş yapar?" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /ile ders farkı/ })).toHaveCount(0);
});

test("önceki yılların sırası, puanı ve kontenjanı yazar", async ({ page }) => {
  await page.goto("./program/tobb-ekonomi-ve-teknoloji-bilgisayar/");
  const first = page.locator(".history tbody").first();
  await expect(first.locator("tr").first()).toHaveText("Türkçe, burslu");
  await expect(first.locator("tr th[scope=row]")).toHaveText(["2026", "2025", "2024", "2023"]);
  await expect(first.locator("tr").nth(2)).toContainText("2.225");
  await page.goto("./karsilastir/?k=203190981");
  await expect(page.getByRole("row", { name: "2025 sırası 337" })).toBeVisible();
});

test("hakkında: uygulama ve veri", async ({ page }) => {
  await page.goto("./");
  await page.locator(".head").getByRole("link", { name: "Hakkında" }).click();
  await expect(page).toHaveURL(/\/hakkinda\/$/);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(["Uygulama hakkında", "Veri hakkında"]);
  await expect(page.locator("#uygulama")).toContainText("© 2026 Mücahit Karakütük");
  await expect(page.getByRole("link", { name: "mucahitkrktk.20@gmail.com" })).toHaveAttribute("href", "mailto:mucahitkrktk.20@gmail.com");
});

test("kartta rektör, dekan ve bölüm başkanı yazar", async ({ page }) => {
  await page.goto("./?bolum=bilgisayar&ara=orta+doğu&sehir=ankara");
  await expect(rows(page).first().locator(".leaders li")).toHaveText([/^Rektör: Prof\. Dr\. /, "Dekan: Prof. Dr. Görkem Külah", "Bölüm başkanı: Prof. Dr. Pınar Karagöz"]);
});

test("fakülte kartta, bölüm sayfasında ve karşılaştırmada yazar", async ({ page }) => {
  await page.goto("./?bolum=bilgisayar&ara=gazi");
  await expect(rows(page).filter({ hasText: "Teknoloji Fakültesi" })).toHaveCount(1);
  await page.goto("./program/tobb-ekonomi-ve-teknoloji-bilgisayar/");
  await expect(page.locator(".title .faculty")).toHaveText("Mühendislik Fakültesi");
  await page.goto("./karsilastir/?k=203190981");
  await expect(page.getByRole("row", { name: /^Fakülte Mühendislik/ })).toBeVisible();
});
