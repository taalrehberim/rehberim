# TAAL Dijital Rehberlik Portalı

[Tavşanlı Atatürk Anadolu Lisesi – TAAL Rehberim](https://taalrehberim.github.io/rehberim/)

## SEO bakımı

- [Site haritası](https://taalrehberim.github.io/rehberim/sitemap.xml): yalnızca herkese açık, aramada görünmesi amaçlanan sayfalar. Yeni bir modül eklenirse `seo.js` ve `sitemap.xml` birlikte güncellenir.
- `seo.js`: mevcut `?sayfa=` adresleri için başlık, açıklama ve canonical üretir; filtreli KPSS adresleri ana KPSS adresine bağlanır. Okula özgü işlem sayfaları için JavaScript ile noindex uygulanır; erişim kontrolü değildir.
- Google doğrulama HTML dosyası korunmalıdır. Search Console'da URL öneki olarak `https://taalrehberim.github.io/rehberim/` seçilir; site haritası gönderilir.
- Bu bir GitHub Pages proje sitesidir. Google robots.txt dosyasını alan adının kökünde (`https://taalrehberim.github.io/robots.txt`) okur; proje alt dizinindeki robots.txt bu amaçla geçerli değildir.
