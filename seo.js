/* TAAL: metadata for existing query-string routes; no visual changes. */
(() => {
  "use strict";
  const base = "https://taalrehberim.github.io/rehberim/";
  const pages = {
  "ana": [
    "TAAL Dijital Rehberlik Portalı | Tavşanlı Atatürk Anadolu Lisesi",
    "Tavşanlı Atatürk Anadolu Lisesi Rehberlik Servisi: YKS hazırlık, çalışma planı, meslek rehberi, KPSS atama puanları ve öğrenci, veli, öğretmen kaynakları."
  ],
  "sinif": [
    "2027 YKS Hazırlık Rehberi | TAAL Rehberim",
    "2027 TYT ve AYT hazırlık kaynakları, çalışma stratejileri, kişisel YKS planlayıcı ve konu takibi."
  ],
  "meslek": [
    "Meslek Rehberi ve Üniversite Bölümleri | TAAL Rehberim",
    "Üniversite bölümlerini ve meslekleri keşfet; eğitim, beceriler, çalışma alanları ve kamu istihdamı seçeneklerini karşılaştır."
  ],
  "universite": ["Türkiye Üniversite Rehberi ve Üniversite Karşılaştırma | TAAL Rehberim","81 ilde 208 yükseköğretim kurumunu şehir ve türüne göre araştır. Hedef üniversite listesi oluştur, karşılaştır ve YÖK Atlas kaynaklarını incele."],
  "yurtdisi": ["Yurt Dışı Üniversite Eğitimi, Başvuru ve YÖK Denklik Rehberi | TAAL Rehberim","İtalya, Polonya, Almanya, Macaristan, Hollanda, Birleşik Krallık ve Avusturya üniversite başvuru ve burs kaynaklarını, YÖK tanıma ve denklik adımlarını incele."],
  "kpss": [
    "KPSS 2026/2 Atama Taban Puanları ve Kadrolar | TAAL Rehberim",
    "KPSS 2026/2 merkezî yerleştirme sonuçlarını bölüm, il, kurum, kadro, eğitim düzeyi ve nitelik koduna göre incele."
  ],
  "derssecimi": [
    "10. Sınıf Ders Seçimi Asistanı | TAAL Rehberim",
    "Sayısal, eşit ağırlık, sözel ve dil seçeneklerini ilgi alanların, ders hazırlığın ve kariyer hedeflerinle değerlendir."
  ],
  "puan": [
    "2027 YKS TYT AYT YDT Puan Hesaplama | TAAL Rehberim",
    "Deneme sonuçlarından TYT, AYT ve YDT netlerini ve yaklaşık sınav puanlarını hesapla. Sonuçlar ÖSYM puanı veya sıralama garantisi değildir."
  ],
  "kutuphane": [
    "TYT AYT ve Lise Konu Takip Listeleri | TAAL Rehberim",
    "10. ve 11. sınıf ile TYT ve AYT çalışma konularını işaretle; öğrenme, tekrar ve soru çözme ilerlemeni takip et."
  ],
  "arac": [
    "Pomodoro, Net Hesaplama ve Çalışma Araçları | TAAL Rehberim",
    "50 dakikalık Pomodoro sayacı, net hesaplayıcı ve konu takibi ile ders çalışma düzenini planla."
  ],
  "veli": [
    "Veli Rehberi: YKS Sürecinde Aile Desteği | TAAL Rehberim",
    "Öğrencilerin sınav sürecinde aile desteği, iletişim, sınav kaygısı ve akademik gelişim hakkında rehberlik önerileri."
  ],
  "bulten": [
    "YKS ve Rehberlik Bülteni | TAAL Rehberim",
    "Rehberlik haberleri, YKS gelişmeleri, okul seminerleri ve öğrencilere yönelik bilgilendirme kaynakları."
  ],
  "firsatlar": [
    "Öğrenci Bursları ve Eğitim Fırsatları | TAAL Rehberim",
    "Öğrenciler için burs duyuruları, eğitim destekleri, yarışmalar ve proje fırsatları; başvuru koşullarını kaynaklarından kontrol et."
  ],
  "pano": [
    "Rehberlik Panoları ve Broşürler | TAAL Rehberim",
    "Öğrenciler ve veliler için rehberlik afişleri, bilgilendirme broşürleri ve yazdırılabilir eğitim materyalleri."
  ],
  "kaynak": [
    "MEB, ÖSYM ve YÖK Resmî Kaynakları | TAAL Rehberim",
    "Eğitim, sınav, üniversite tercihleri ve kariyer planlama için resmî kaynaklara ulaş."
  ]
};
  const local = {
  "anket": "Anketler ve Değerlendirmeler",
  "randevu": "Rehberlik Randevusu",
  "cevap": "Deneme Sınavı Cevap Anahtarları",
  "ogretmen": "Öğretmen Rehberim",
  "envanter": "Mesleki İlgi ve Değer Envanteri"
};
  function setMeta(key, name, value) {
    let tag = document.head.querySelector('meta[' + key + '="' + name + '"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(key, name);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', value);
  }
  function update(route) {
    const query = new URLSearchParams(location.search);
    const requested = query.get('sayfa') || location.hash.slice(1) || 'ana';
    const normalized = requested === 'kariyer' ? 'randevu' : requested === 'taslak' ? 'pano' : requested;
    const key = route || normalized;
    const publicPage = Object.prototype.hasOwnProperty.call(pages, key);
    const privatePage = Object.prototype.hasOwnProperty.call(local, key);
    const [title, description] = publicPage ? pages[key] : privatePage ? [local[key] + ' | TAAL Rehberim', 'Tavşanlı Atatürk Anadolu Lisesi rehberlik hizmetleri.'] : pages.ana;
    const url = base + ((publicPage || privatePage) && key !== 'ana' ? '?sayfa=' + encodeURIComponent(key) : '');
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', privatePage ? 'noindex, follow' : 'index, follow');
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    for (const [name, value] of Object.entries({'og:title': title, 'og:description': description, 'og:url': url, 'og:type': 'website', 'og:locale': 'tr_TR', 'og:site_name': 'TAAL Dijital Rehberlik Portalı', 'og:image': base + 'okul.webp'})) setMeta('property', name, value);
    let schema = document.getElementById('taal-website-schema');
    if (key === 'ana') {
      if (!schema) {
        schema = document.createElement('script');
        schema.id = 'taal-website-schema';
        schema.type = 'application/ld+json';
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'TAAL Dijital Rehberlik Portalı',alternateName:'TAAL REHBERİM',url:base,inLanguage:'tr',publisher:{'@type':'Organization',name:'Tavşanlı Atatürk Anadolu Lisesi'}});
    } else if (schema) schema.remove();
  }
  window.TAALUpdateSEO = update;
  update();
})();
