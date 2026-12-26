// Çalıştırmak için: npm test
const test = require("node:test");
const assert = require("node:assert");
const { ATIKLAR, KUTU_ADLARI } = require("../js/veriler.js");
const { SEVIYELER, dogruKutuMu, yeniSkor, rastgeleAtik, yildizSayisi } = require("../js/kurallar.js");
const { ATIK_CIZIMLERI } = require("../js/cizimler.js");

const gazete = ATIKLAR.find(atik => atik.ad === "Gazete");

test("gazete yalnızca kâğıt kutusunda doğrudur", () => {
  assert.equal(dogruKutuMu(gazete, "kagit"), true);
  assert.equal(dogruKutuMu(gazete, "cam"), false);
  assert.equal(dogruKutuMu(gazete, "plastik"), false);
});

test("doğru kutu 10 puan ekler, yanlış kutu 5 puan düşürür", () => {
  assert.equal(yeniSkor(20, true), 30);
  assert.equal(yeniSkor(20, false), 15);
});

test("skor sıfırken yanlış kutu da skoru değiştirir", () => {
  assert.equal(yeniSkor(0, false), -5);
});

test("aynı atık arka arkaya gelmez", () => {
  let onceki = null;
  for (let i = 0; i < 1000; i++) {
    const atik = rastgeleAtik(ATIKLAR, onceki);
    assert.ok(atik);
    assert.notEqual(atik, onceki);
    onceki = atik;
  }
});

test("üç seviye vardır ve her seviye öncekinden zordur", () => {
  assert.equal(SEVIYELER.length, 3);
  for (let i = 1; i < SEVIYELER.length; i++) {
    assert.ok(SEVIYELER[i].atikSayisi > SEVIYELER[i - 1].atikSayisi);
    assert.ok(SEVIYELER[i].sure < SEVIYELER[i - 1].sure);
  }
});

test("her atığın geçerli bir kutusu, her kutunun en az bir atığı vardır", () => {
  for (const atik of ATIKLAR) assert.ok(KUTU_ADLARI[atik.tur], atik.ad);
  for (const tur of Object.keys(KUTU_ADLARI)) {
    assert.ok(ATIKLAR.some(atik => atik.tur === tur), tur);
  }
});

test("her atığın bir resmi vardır", () => {
  for (const atik of ATIKLAR) assert.ok(ATIK_CIZIMLERI[atik.cizim], atik.ad);
});

test("yıldız sayısı hata arttıkça azalır", () => {
  assert.deepEqual([0, 1, 2, 3, 10].map(yildizSayisi), [3, 2, 2, 1, 1]);
});
