// Oyundaki atıklar.
// ad: atığın adı, gorevAdi: "... doğru kutuya taşı" cümlesindeki hâli,
// tur: hangi kutuya ait olduğu, cizim: cizimler.js içindeki resminin adı
const ATIKLAR = [
  { ad: "Gazete", gorevAdi: "Gazeteyi", tur: "kagit", cizim: "gazete" },
  { ad: "Karton kutu", gorevAdi: "Karton kutuyu", tur: "kagit", cizim: "karton" },
  { ad: "Eski defter", gorevAdi: "Eski defteri", tur: "kagit", cizim: "defter" },

  { ad: "Cam şişe", gorevAdi: "Cam şişeyi", tur: "cam", cizim: "camSise" },
  { ad: "Cam kavanoz", gorevAdi: "Cam kavanozu", tur: "cam", cizim: "kavanoz" },
  { ad: "Soda şişesi", gorevAdi: "Soda şişesini", tur: "cam", cizim: "soda" },

  { ad: "Plastik su şişesi", gorevAdi: "Plastik su şişesini", tur: "plastik", cizim: "suSisesi" },
  { ad: "Şampuan kutusu", gorevAdi: "Şampuan kutusunu", tur: "plastik", cizim: "sampuan" },
  { ad: "Deterjan bidonu", gorevAdi: "Deterjan bidonunu", tur: "plastik", cizim: "deterjan" }
];

const KUTU_ADLARI = { kagit: "Kâğıt", cam: "Cam", plastik: "Plastik" };

// Testler Node.js ile çalışırken bu dosyayı kullanabilsin diye.
if (typeof module !== "undefined") module.exports = { ATIKLAR, KUTU_ADLARI };
