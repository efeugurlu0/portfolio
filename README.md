# Kişisel Portfolyo

Siber güvenlik ve bug bounty odaklı kişisel sitem. Canlı: **https://efeugurlu0.github.io** (GitHub Pages; Türkiye'de workers.dev engelli olduğu için birincil adres bu)

Astro ile üretilen statik bir site; Cloudflare Workers (statik dosyalar) üzerinde çalışır.
Sayfada <kbd>`</kbd> tuşuna basınca gizli bir terminal açılır (`help` yazarak başla).

## Güvenlik

Site, bir güvenlik araştırmacısının sitesinden beklenecek şekilde sıkılaştırıldı:

- **Sıkı CSP:** `default-src 'none'`; script, stil ve font yalnızca aynı kaynaktan. Sayfada gömülü (inline) script veya stil yok.
- **Güvenlik başlıkları:** HSTS, `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy, Permissions-Policy, COOP/CORP ([`public/_headers`](public/_headers)).
- **HTTP → HTTPS** yönlendirmesi ([`worker/index.js`](worker/index.js)).
- **E-posta botlardan gizli:** adres kaynak kodda düz metin olarak geçmez; yalnızca gerçek bir kullanıcı tıklamasıyla tarayıcıda çözülür.
- **Dış kaynak yok:** fontlar dahil her şey kendi sunucusundan gelir; üçüncü taraf takip yok.
- Terminal, kullanıcı girdisini yalnızca `textContent` ile basar (XSS'e kapalı).
- [`security.txt`](public/.well-known/security.txt) mevcut; bir açık bulursan lütfen bildir.

## Geliştirme

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/
npm run deploy   # build + Cloudflare Workers
```

İçeriğin tamamı [`src/data/site.ts`](src/data/site.ts) dosyasında.

> Not: `.npmrc` içindeki `force=true`, Windows Uygulama Denetimi yerel `.node` dosyalarını engellediği için
> Astro'nun WASM derleyicisinin kurulabilmesi içindir.
