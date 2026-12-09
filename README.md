# SpeakClear — Ingliz tili talaffuzi platformasi

SpeakClear — o‘zbek va rus tilida so‘zlashuvchilar uchun mo‘ljallangan, sun’iy intellekt API lari va majburiy backend siz, to‘liq brauzer ichida ishlaydigan ingliz tili talaffuzini o‘rganish platformasi (PWA + Telegram Mini App).

## Asosiy imkoniyatlar

- **Tashxis testi (Placement Diagnostic):** 10 ta maqsadli so‘z va gap orqali shaxsiy zaif tovushlar xaritasini tuzish (yoki nutqni tanish mavjud bo‘lmasa, o‘z-o‘zini baholash).
- **Tovushlar laboratoriyasi (Sound Lab):** Barcha 44 ta ingliz fonemasi (24 undosh va 20 unli), General American (GA) modeli, RP farqlari, o‘zbek tilidagi tushuntirish va har bir tovush uchun alohida artikulyatsion SVG sxemalar.
- **Minimal juftliklar (Minimal Pairs):** 69 ta haqiqiy minimal juftlik, eshitib ajratish va talaffuz mashqlari.
- **So‘z tekshiruvi va IPA lug‘ati:** `open-dict-data/ipa-dict` (MIT litsenziyasi) asosida 4 535 ta tasdiqlangan inglizcha so‘zning US/UK IPA transkripsiyasi, bo‘g‘in va urg‘u tahlili, Levenshtein tekislash asosidagi shaffof ball tizimi.
- **Urg‘u va intonatsiya:** 106 ta so‘z oilasi siljishi, ot/fe’l juftliklari, qo‘shma otlar, gap urg‘usi va ohang konturlari.
- **Shadowing rejimi:** A1–C1 darajalaridagi 65 ta gap va 15 ta dialog, tezlik boshqaruvi (0.5x–1.2x) va sanash taymeri.
- **Tez aytish (Tongue Twisters):** 44 ta mashq, 60 soniyalik taymer va tezlik zinapoyasi.
- **Kunlik reja va SRS:** SM-2 / Leitner oraliqli takrorlash asosida 10 daqiqalik shaxsiy reja.
- **Mini-o‘yinlar:** Vaqt bilan poyga (60s), Tovush detektivi va Aks-sado (Echo) sinovi.
- **To‘liq mahalliy saqlash:** Audio yozuvlar IndexedDB da, natijalar LocalStorage da saqlanadi; JSON eksport/import va to‘liq o‘chirish mavjud.

## Mahalliy kompyuterda (statik serverda) ishga tushirish

Hech qanday build bosqichi yoki Node.js kutubxonasi shart emas. Loyiha papkasida istalgan statik serverni ishga tushiring:

```bash
# Python 3 yordamida:
python3 -m http.server 8080

# Yoki Node.js npx serve yordamida:
npx serve . -l 8080
```

So‘ng brauzerda `http://localhost:8080` manzilini oching. (Mikrofon va Service Worker `localhost` yoki `HTTPS` muhitida to‘liq ishlaydi.)

## GitHub Pages ga joylash

1. Loyiha fayllarini (`index.html`, `manifest.json`, `sw.js`, `css/`, `js/`, `data/`, `icons/`) GitHub repozitoriyasiga yuklang.
2. Repozitoriyaning **Settings → Pages** bo‘limiga kiring.
3. **Source** sifatida `Deploy from a branch` va `main` / `/ (root)` ni tanlang.
4. Bir necha daqiqadan so‘ng ilova `https://<username>.github.io/<repo>/` manzilida HTTPS bilan ishga tushadi. Barcha yo‘llar nisbiy (`./`) bo‘lgani uchun subpath da ham muammosiz ishlaydi.

## Netlify ga joylash

1. [Netlify](https://app.netlify.com/) ga kiring.
2. **Add new site → Deploy manually** orqali loyiha papkasini sudrab tashlang (yoki GitHub repozitoriyasini ulang, Build command ni bo‘sh qoldiring, Publish directory: `.`).
3. Ilova avtomatik HTTPS bilan ochiladi va PWA sifatida o‘rnatishga tayyor bo‘ladi.

## Telegram BotFather orqali ulash

1. Telegram da `@BotFather` ga `/newbot` yuboring va bot yarating.
2. `/newapp` yoki `/setmenubutton` buyrug‘i orqali Netlify/GitHub Pages dagi `HTTPS` manzilingizni kiriting.
3. Ilova Telegram ichida ochilganda `Telegram.WebApp.ready()`, `expand()`, mavzu sinxronizatsiyasi, til aniqlash va `BackButton` avtomatik ishlaydi.
4. **Xavfsizlik eslatmasi:** `initDataUnsafe` faqat interfeys qulayligi uchun ishlatiladi va hech qachon ishonchli autentifikatsiya sifatida qabul qilinmaydi; agar kelajakda foydalanuvchi hisobi kerak bo‘lsa, `initData` imzosini server (backend) da tekshirish shart. Bot tokenlari frontend fayllarda saqlanmaydi.

## Mikrofon ruxsatini tekshirish

1. Ilovaning **Sozlamalar → Mikrofonni tekshirish** bo‘limiga kiring va «Mikrofonni sinash» tugmasini bosing.
2. Brauzer so‘raganda mikrofon ruxsatini tasdiqlang.
3. Agar ruxsat rad etilgan bo‘lsa, manzil satridagi qulf belgisidan mikrofonni yoqing.
4. Telegram Android WebView da mikrofon ruxsati cheklansa, yuqori o‘ng menyudan **«Brauzerda ochish» (Chrome)** ni tanlang.

## Internet va oflayn ishlash taqsimoti

| Funksiya | Oflayn ishlaydimi? | Izoh |
| --- | --- | --- |
| Tovushlar (44 fonema), SVG sxemalar, minimal juftliklar, urg‘u, shadowing, tez aytish | **Ha** | Service Worker orqali keshlanadi |
| IPA lug‘ati (4 535 so‘z) va bo‘g‘in tahlili | **Ha** | `data/words-ipa.js` da mahalliy saqlangan |
| Audio yozib olish, ijro etish va A/B taqqoslash | **Ha** | `MediaRecorder` + IndexedDB |
| Natijalar, SRS kunlik reja, JSON eksport/import | **Ha** | LocalStorage + IndexedDB |
| Brauzer TTS ovoz chiqarish | **Qisman** | Qurilmada tizim ingliz ovozlari o‘rnatilgan bo‘lishi kerak |
| `SpeechRecognition` (avtomatik nutqni matnga aylantirish) | **Yo‘q (brauzerga bog‘liq)** | Chrome/Edge bulut xizmati uchun internet talab qiladi |

## Brauzer moslik jadvali

| Brauzer | Yozib olish (MediaRecorder) | TTS ovoz | SpeechRecognition (STT) | Zaxira rejim |
| --- | --- | --- | --- | --- |
| **Chrome (Desktop / Android)** | Ha | Ha | Ha (internet bilan) | Oflaynda o‘z-o‘zini baholash |
| **Microsoft Edge** | Ha | Ha | Ha (internet bilan) | Oflaynda o‘z-o‘zini baholash |
| **Mozilla Firefox** | Ha | Ha | Yo‘q | Yozish, A/B taqqoslash va o‘z-o‘zini baholash |
| **Safari (macOS / iOS)** | Ha (`audio/mp4`) | Ha | Cheklangan / qisman | Avtomatik aniqlash + o‘z-o‘zini baholash |
| **Telegram Android WebView** | Qurilmaga bog‘liq | Ha | Ko‘pincha cheklangan | Chrome da ochish yo‘riqnomasi + o‘z-o‘zini baholash |

## Ma’lum cheklovlar (Known Limitations)

1. Brauzerning `SpeechRecognition` API si so‘z darajasida taxminiy matn qaytaradi — u real fonetik tahlilchi yoki inson o‘qituvchi emas.
2. Ayrim alohida undosh tovushlarni (`/θ/`, `/ŋ/`, `/h/`) TTS alohida bo‘g‘insiz ayta olmaydi; shu sabab Sound Lab da misol so‘zlar orqali tinglash ta’minlangan.
3. Shadowing da so‘zma-so‘z yoritish brauzerning `onboundary` hodisasiga tayanadi; bu hodisani bermaydigan brauzerlarda gap darajasidagi kuzatuv ishlaydi.

## Lug‘at manbasi va litsenziya

- Mahalliy IPA lug‘ati `open-dict-data/ipa-dict` (`en_US` va `en_UK`, Wiktionary va CMUdict asosida) loyihasidan **MIT License** shartlari asosida olingan va tekshirilgan.
