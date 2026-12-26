// Oyunun akışı: ekranlar, süre, sürükle-bırak ve sonuç.

const bul = id => document.getElementById(id);
const atikKutusu = bul("atik");
const kutular = document.querySelectorAll(".kutu");

// ---- Oyunun o anki durumu ----
let seviye = 0;            // SEVIYELER listesindeki sıra (0, 1, 2)
let skor = 0;
let seviyeBasiSkoru = 0;   // seviye tekrar edilirse skor buraya döner
let kalanAtik = 0;
let kalanSure = 0;
let dogruSayisi = 0;
let yanlisSayisi = 0;
let simdikiAtik = null;
let oynaniyor = false;
let sayac = null;

// ---- Ekranlar ----
function ekranGoster(ad) {
  for (const ekran of document.querySelectorAll(".ekran")) {
    ekran.hidden = ekran.id !== ad;
  }
}

function bilgileriYaz() {
  bul("seviyeYazisi").textContent = seviye + 1;
  bul("skorYazisi").textContent = skor;
  bul("kalanYazisi").textContent = kalanAtik;
  bul("sureYazisi").textContent = kalanSure;
  bul("sureKutusu").classList.toggle("sureAz", kalanSure <= 5);
  bul("sureDolgusu").style.transform = `scaleX(${kalanSure / SEVIYELER[seviye].sure})`;
}

function mesajYaz(yazi, sinif) {
  bul("mesaj").textContent = yazi;
  bul("mesaj").className = sinif;
}

function kutuyuBul(tur) {
  return document.querySelector(`.kutu[data-tur="${tur}"]`);
}

// ---- Seviye akışı ----
function seviyeBaslat(yeniSeviye) {
  seviye = yeniSeviye;
  seviyeBasiSkoru = skor;
  kalanAtik = SEVIYELER[seviye].atikSayisi;
  kalanSure = SEVIYELER[seviye].sure;
  dogruSayisi = 0;
  yanlisSayisi = 0;
  oynaniyor = true;

  document.body.dataset.tema = seviye;   // gündüz, gün batımı, gece
  efektleriTemizle();
  mesajYaz("", "");
  atikGetir();
  bilgileriYaz();
  ekranGoster("oyun");

  clearInterval(sayac);
  sayac = setInterval(saniyeGecti, 1000);
}

function saniyeGecti() {
  if (document.hidden) return;   // uygulama arka plandayken süre durur
  kalanSure--;
  bilgileriYaz();
  if (kalanSure <= 0) seviyeyiBitir(false);
}

function atikGetir() {
  simdikiAtik = rastgeleAtik(ATIKLAR, simdikiAtik);
  atikKutusu.innerHTML = atikSvg(simdikiAtik.cizim);
  bul("gorev").textContent = simdikiAtik.gorevAdi + " doğru kutuya taşı";
}

// Oyuncu bir kutu seçtiğinde çalışır.
function cevapla(kutuTuru) {
  if (!oynaniyor) return;        // tur bittiyse girişi kabul etme

  const dogruMu = dogruKutuMu(simdikiAtik, kutuTuru);
  const kutu = kutuyuBul(kutuTuru);
  skor = yeniSkor(skor, dogruMu);

  if (dogruMu) {
    dogruSayisi++;
    kalanAtik--;
    mesajYaz("Doğru! +10 puan", "dogru");
    dogruEfekti(atikKutusu, kutu);
    if (kalanAtik > 0) atikGetir();
  } else {
    yanlisSayisi++;              // aynı atık kalır, oyuncu yeniden dener
    mesajYaz(`Yanlış kutu, −5 puan. ${simdikiAtik.ad} ${KUTU_ADLARI[simdikiAtik.tur].toLocaleLowerCase("tr")} kutusuna atılır.`, "yanlis");
    yanlisEfekti(kutu);
  }

  bilgileriYaz();
  if (kalanAtik === 0) seviyeyiBitir(true);
}

function seviyeyiBitir(kazandiMi) {
  oynaniyor = false;
  clearInterval(sayac);
  suruklemeyiBirak();
  enYuksekSkoruKaydet();

  const sonSeviyeMi = seviye === SEVIYELER.length - 1;
  let baslik, aciklama, dugme;
  if (!kazandiMi) {
    baslik = "Süre bitti!";
    aciklama = `${kalanAtik} atık kaldı. Bu seviyeyi yeniden deneyebilirsin.`;
    dugme = "Tekrar dene";
  } else if (!sonSeviyeMi) {
    baslik = `${seviye + 1}. seviye tamam!`;
    aciklama = "Sıradaki seviyede daha çok atık ve daha az süre var.";
    dugme = "Sonraki seviye";
  } else {
    baslik = "Tebrikler, çöp avcısı!";
    aciklama = "Üç seviyeyi de tamamladın.";
    dugme = "Yeniden oyna";
  }

  yildizlariGoster(kazandiMi ? yildizSayisi(yanlisSayisi) : 0);
  if (kazandiMi) konfetiYagdir();
  bul("sonucBaslik").textContent = baslik;
  bul("sonucAciklama").textContent = aciklama;
  bul("sonucSkor").textContent = skor;
  bul("dogruYazisi").textContent = dogruSayisi;
  bul("yanlisYazisi").textContent = yanlisSayisi;
  bul("devamDugmesi").textContent = dugme;
  bul("devamDugmesi").onclick = () => {
    if (!kazandiMi) {
      skor = seviyeBasiSkoru;
      seviyeBaslat(seviye);
    } else if (!sonSeviyeMi) {
      seviyeBaslat(seviye + 1);
    } else {
      yeniOyun();
    }
  };
  ekranGoster("sonuc");
}

function yeniOyun() {
  skor = 0;
  seviyeBaslat(0);
}

// ---- En yüksek skor (yalnızca bu cihazda saklanır) ----
function enYuksekSkoruOku() {
  try { return Number(localStorage.getItem("enYuksekSkor")) || 0; }
  catch { return 0; }            // tarayıcı kayda izin vermiyorsa oyun yine çalışsın
}

function enYuksekSkoruKaydet() {
  if (skor <= enYuksekSkoruOku()) return;
  try { localStorage.setItem("enYuksekSkor", skor); } catch { /* kayıt kapalı */ }
}

function anaEkraniAc() {
  document.body.dataset.tema = 0;
  bul("enYuksek").textContent = enYuksekSkoruOku();
  ekranGoster("baslangic");
}

// ---- Sürükle-bırak ----
// Pointer olayları hem parmakla hem fareyle çalışır.
let parmak = null;               // sürükleyen parmağın numarası
let baslangicX = 0;
let baslangicY = 0;

function altindakiKutu(x, y) {
  return document.elementsFromPoint(x, y).find(oge => oge.classList.contains("kutu"));
}

function kutuyuVurgula(secilen) {
  kutular.forEach(kutu => kutu.classList.toggle("uzerinde", kutu === secilen));
  atikKutusu.classList.toggle("kutuda", Boolean(secilen));
}

function suruklemeyiBirak() {
  parmak = null;
  atikKutusu.classList.remove("surukleniyor");
  atikKutusu.style.transform = "";
  kutuyuVurgula(null);
}

atikKutusu.addEventListener("pointerdown", olay => {
  if (!oynaniyor || parmak !== null) return;
  parmak = olay.pointerId;
  baslangicX = olay.clientX;
  baslangicY = olay.clientY;
  atikKutusu.setPointerCapture(parmak);
  atikKutusu.classList.add("surukleniyor");
});

atikKutusu.addEventListener("pointermove", olay => {
  if (olay.pointerId !== parmak) return;
  const x = olay.clientX - baslangicX;
  const y = olay.clientY - baslangicY;
  atikKutusu.style.transform = `translate(${x}px, ${y}px)`;
  kutuyuVurgula(altindakiKutu(olay.clientX, olay.clientY));
});

atikKutusu.addEventListener("pointerup", olay => {
  if (olay.pointerId !== parmak) return;
  const kutu = altindakiKutu(olay.clientX, olay.clientY);
  const birakilanAtik = simdikiAtik;
  const birakilanYer = atikKutusu.style.transform;
  if (kutu) cevapla(kutu.dataset.tur);
  suruklemeyiBirak();
  if (oynaniyor && simdikiAtik === birakilanAtik) yerineKaydir(atikKutusu, birakilanYer);
});

atikKutusu.addEventListener("pointercancel", suruklemeyiBirak);

// Tarayıcı hızlı sürüklemeyi sayfa kaydırması sanıp hemen ardından gelen
// dokunuşu yok sayıyordu. Bu satır atığın üzerinde kaydırmayı tamamen kapatır.
atikKutusu.addEventListener("touchstart", olay => olay.preventDefault(), { passive: false });

// Sürükleyemeyenler kutuya dokunarak veya klavyeyle de oynayabilir.
kutular.forEach(kutu => kutu.addEventListener("click", () => cevapla(kutu.dataset.tur)));

// ---- Başlangıç ----
resimleriYerlestir();
bul("baslaDugmesi").addEventListener("click", yeniOyun);
bul("anaMenuDugmesi").addEventListener("click", anaEkraniAc);
anaEkraniAc();

// İnternetsiz çalışma: yalnızca site olarak açıldığında kurulur.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}
