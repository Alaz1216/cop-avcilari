// Oyunun kuralları. Ekranla ilgisi olmadığı için ayrı test edilebilir.

// Seviye ilerledikçe atık sayısı artar, süre (saniye) kısalır.
const SEVIYELER = [
  { atikSayisi: 8, sure: 45 },
  { atikSayisi: 10, sure: 35 },
  { atikSayisi: 12, sure: 25 }
];

const DOGRU_PUANI = 10;
const YANLIS_PUANI = -5;

function dogruKutuMu(atik, kutuTuru) {
  return atik.tur === kutuTuru;
}

function yeniSkor(skor, dogruMu) {
  return skor + (dogruMu ? DOGRU_PUANI : YANLIS_PUANI);
}

// Listeden rastgele bir atık seçer. Aynı atık arka arkaya gelmez.
function rastgeleAtik(atiklar, oncekiAtik) {
  const adaylar = atiklar.filter(atik => atik !== oncekiAtik);
  return adaylar[Math.floor(Math.random() * adaylar.length)];
}

// Biten seviyenin yıldızı: hatasız 3, en çok iki hatayla 2, daha fazlasıyla 1.
function yildizSayisi(yanlisSayisi) {
  if (yanlisSayisi === 0) return 3;
  return yanlisSayisi <= 2 ? 2 : 1;
}

if (typeof module !== "undefined") {
  module.exports = { SEVIYELER, dogruKutuMu, yeniSkor, rastgeleAtik, yildizSayisi };
}
