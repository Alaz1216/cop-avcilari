// Görsel efektler. Skoru veya kuralları değiştirmez, yalnızca ekranda hareket gösterir.

const efektKatmani = document.getElementById("efektler");
const KONFETI_RENKLERI = ["#ffd23f", "#ff5d8f", "#3ec1ff", "#5bd66b", "#b48cff", "#ff9340"];

// Telefonda "hareketi azalt" ayarı açıksa uçan parçalar gösterilmez.
const hareketAz = window.matchMedia("(prefers-reduced-motion: reduce)");

function rastgele(enAz, enCok) {
  return enAz + Math.random() * (enCok - enAz);
}

// Bir ögeyi efekt katmanına koyar, hareket ettirir ve bitince siler.
function oynatVeSil(oge, kareler, ayarlar) {
  efektKatmani.append(oge);
  oge.animate(kareler, { fill: "both", ...ayarlar }).onfinish = () => oge.remove();
}

// Yeni seviye başlarken önceki seviyenin konfetisi ekranda kalmasın.
function efektleriTemizle() {
  efektKatmani.replaceChildren();
}

// Verilen noktadan etrafa renkli parçalar saçar.
function parcacikSac(x, y, adet) {
  for (let i = 0; i < adet; i++) {
    const parca = document.createElement("i");
    parca.className = "parca";
    parca.style.background = KONFETI_RENKLERI[i % KONFETI_RENKLERI.length];
    parca.style.borderRadius = i % 3 === 0 ? "50%" : "3px";
    const yanaGit = rastgele(-110, 110);
    const yukariGit = rastgele(-190, -70);
    oynatVeSil(parca, [
      { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 1 },
      { transform: `translate(${x + yanaGit * 0.7}px, ${y + yukariGit}px) rotate(200deg) scale(1)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${x + yanaGit}px, ${y + 40}px) rotate(500deg) scale(.4)`, opacity: 0 }
    ], { duration: rastgele(600, 1000), easing: "ease-out" });
  }
}

// Kutunun üzerinden yukarı çıkan "+10" veya "−5" yazısı.
function puanUcur(kutu, yazi, sinif) {
  const yer = kutu.getBoundingClientRect();
  const puan = document.createElement("b");
  puan.className = "ucanPuan " + sinif;
  puan.textContent = yazi;
  const x = yer.left + yer.width / 2;
  oynatVeSil(puan, [
    { transform: `translate(${x}px, ${yer.top + yer.height * 0.45}px) translate(-50%, 0) scale(.4)`, opacity: 0 },
    { transform: `translate(${x}px, ${yer.top + yer.height * 0.2}px) translate(-50%, 0) scale(1.2)`, opacity: 1, offset: 0.3 },
    { transform: `translate(${x}px, ${yer.top - 15}px) translate(-50%, 0) scale(1)`, opacity: 0 }
  ], { duration: 900, easing: "ease-out" });
}

// Kutunun yüzünü kısa süre değiştirir: "mutlu" veya "uzgun".
function yuzDegistir(kutu, ifade) {
  kutu.classList.remove("mutlu", "uzgun");
  void kutu.offsetWidth;                  // aynı animasyon baştan başlasın
  kutu.classList.add(ifade);
  clearTimeout(kutu.yuzSayaci);
  kutu.yuzSayaci = setTimeout(() => kutu.classList.remove(ifade), 700);
}

// Doğru seçim: atığın kopyası kutuya girer, kutu sevinir.
function dogruEfekti(atikKutusu, kutu) {
  yuzDegistir(kutu, "mutlu");
  puanUcur(kutu, "+10", "dogru");
  if (hareketAz.matches) return;

  const atikYeri = atikKutusu.getBoundingClientRect();
  const kutuYeri = kutu.getBoundingClientRect();
  const kutuX = kutuYeri.left + kutuYeri.width / 2;
  const kutuY = kutuYeri.top + kutuYeri.height * 0.25;

  const kopya = document.createElement("div");
  kopya.className = "ucanAtik";
  kopya.style.width = kopya.style.height = atikYeri.width + "px";
  kopya.innerHTML = atikKutusu.innerHTML;
  const bitisX = kutuX - atikYeri.width / 2;
  const bitisY = kutuY - atikYeri.height / 2;
  oynatVeSil(kopya, [
    { transform: `translate(${atikYeri.left}px, ${atikYeri.top}px)`, opacity: 1 },
    { transform: `translate(${bitisX}px, ${bitisY - 30}px) scale(.6) rotate(15deg)`, opacity: 1, offset: 0.6 },
    { transform: `translate(${bitisX}px, ${bitisY + 20}px) scale(.15) rotate(40deg)`, opacity: 0 }
  ], { duration: 380, easing: "ease-in" });
  parcacikSac(kutuX, kutuY, 14);
}

// Yanlış seçim: kutu üzülür ve sallanır (sallanma stil.css içinde).
function yanlisEfekti(kutu) {
  yuzDegistir(kutu, "uzgun");
  puanUcur(kutu, "−5", "yanlis");
}

// Bırakılan atığı ortadaki yerine yumuşakça geri götürür.
function yerineKaydir(atikKutusu, baslangicYeri) {
  if (hareketAz.matches) return;
  atikKutusu.animate([{ transform: baslangicYeri }, { transform: "none" }], { duration: 220, easing: "ease-out" });
}

// Seviye kazanılınca yukarıdan konfeti yağar.
function konfetiYagdir() {
  if (hareketAz.matches) return;
  for (let i = 0; i < 70; i++) {
    const parca = document.createElement("i");
    parca.className = "parca buyuk";
    parca.style.background = KONFETI_RENKLERI[i % KONFETI_RENKLERI.length];
    const x = rastgele(0, innerWidth);
    oynatVeSil(parca, [
      { transform: `translate(${x}px, -30px) rotate(0)` },
      { transform: `translate(${x + rastgele(-90, 90)}px, ${innerHeight + 30}px) rotate(${rastgele(400, 1100)}deg)` }
    ], { duration: rastgele(1800, 3400), delay: rastgele(0, 700), easing: "linear" });
  }
}

function yildizlariGoster(sayi) {
  const alan = document.getElementById("yildizlar");
  alan.setAttribute("aria-label", `3 yıldızdan ${sayi} yıldız`);
  alan.innerHTML = [1, 2, 3].map(sira => `<span class="${sira <= sayi ? "dolu" : "bos"}">${yildizSvg(sira <= sayi)}</span>`).join("");
}

// Sayfa açılırken bütün resimleri yerlerine koyar.
function resimleriYerlestir() {
  document.body.insertAdjacentHTML("afterbegin", ORTAK_TANIMLAR);
  document.querySelector(".manzara").innerHTML = sahneSvg();
  document.querySelectorAll(".pervane").forEach(oge => oge.innerHTML = pervaneSvg());
  document.querySelectorAll(".bulut").forEach(oge => oge.innerHTML = bulutSvg());
  document.querySelectorAll(".kutu").forEach(kutu => kutu.innerHTML = kutuSvg(KUTU_ADLARI[kutu.dataset.tur]));

  document.querySelector(".vitrinKutulari").innerHTML = Object.keys(KUTU_ADLARI)
    .map(tur => `<div class="kutuResmi ${tur}">${kutuSvg(KUTU_ADLARI[tur])}</div>`).join("");
  document.querySelector(".vitrinAtiklari").innerHTML = ["gazete", "camSise", "suSisesi"]
    .map(ad => `<div>${atikSvg(ad)}</div>`).join("");
}
