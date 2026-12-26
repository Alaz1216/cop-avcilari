// Oyundaki bütün resimler. Hepsi SVG, yani kodla çizilmiş şekillerden oluşur.
// Bu dosya yalnızca görüntüyle ilgilidir, oyunun kurallarını değiştirmez.

// ---- Ortak parçalar ----

// Birden çok resmin kullandığı ışık ve gölge geçişleri. Sayfaya bir kez eklenir.
const ORTAK_TANIMLAR = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <linearGradient id="silindir">
      <stop offset="0" stop-color="#000" stop-opacity=".22"/>
      <stop offset=".2" stop-color="#fff" stop-opacity=".45"/>
      <stop offset=".45" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".28"/>
    </linearGradient>
    <linearGradient id="egik" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".4"/>
      <stop offset=".5" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".25"/>
    </linearGradient>
    <linearGradient id="ustIsik" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".5"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="yildizRengi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe768"/>
      <stop offset="1" stop-color="#ff9f1c"/>
    </linearGradient>
    <radialGradient id="lambaIsik">
      <stop offset="0" stop-color="#ffe9a3"/>
      <stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/>
    </radialGradient>
  </defs>
</svg>`;

// Bir şekli önce düz renge boyar, sonra üzerine ışık ve gölge ekler.
function hacim(yol, renk, cizgi, isik = "silindir") {
  return `<path d="${yol}" fill="${renk}" fill-rule="evenodd"/>
    <path d="${yol}" fill="url(#${isik})" fill-rule="evenodd"
      stroke="${cizgi}" stroke-width="2.5" stroke-linejoin="round"/>`;
}

// Cam ve plastiğin üzerindeki beyaz parlama çizgisi.
function parlama(yol, kalinlik = 4) {
  return `<path d="${yol}" fill="none" stroke="#fff" stroke-opacity=".75"
    stroke-width="${kalinlik}" stroke-linecap="round"/>`;
}

// Beş köşeli yıldızın köşelerini hesaplar.
function yildizYolu(x, y, yaricap) {
  const noktalar = [];
  for (let i = 0; i < 10; i++) {
    const uzaklik = i % 2 === 0 ? yaricap : yaricap * 0.48;
    const aci = (i * 36 - 90) * Math.PI / 180;
    noktalar.push((x + uzaklik * Math.cos(aci)).toFixed(1) + " " + (y + uzaklik * Math.sin(aci)).toFixed(1));
  }
  return "M" + noktalar.join("L") + "Z";
}

// ---- Atıklar (120 x 120) ----
const ATIK_CIZIMLERI = {
  gazete: `
    <g transform="rotate(-7 60 60)">
      <rect x="27" y="18" width="76" height="92" rx="3" fill="#b9ae95"/>
      <rect x="22" y="14" width="76" height="92" rx="3" fill="#ddd3bb"/>
      ${hacim("M20 10H92Q95 10 95 13V99Q95 102 92 102H20Q17 102 17 99V13Q17 10 20 10Z", "#fffaf0", "#5e5340", "egik")}
      <text x="56" y="28" text-anchor="middle" font-size="19" font-weight="800" fill="#2b2b38">HABER</text>
      <path d="M24 33H88" stroke="#2b2b38" stroke-width="2"/>
      <rect x="24" y="39" width="32" height="26" fill="#8ed3f7"/>
      <circle cx="47" cy="46" r="4" fill="#ffd23f"/>
      <path d="M24 65V57Q33 47 41 57Q49 51 56 60V65Z" fill="#4caf50"/>
      <path d="M62 41H88M62 48H88M62 55H88M62 62H80" stroke="#8b8574" stroke-width="3"/>
      <rect x="24" y="71" width="64" height="6" fill="#2b2b38"/>
      <path d="M24 84H52M24 91H52M60 84H88M60 91H82" stroke="#8b8574" stroke-width="3"/>
      <path d="M17 67H95" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
    </g>`,

  karton: `
    <path d="M60 12L110 35L60 59L10 35Z" fill="#eec48d"/>
    <path d="M10 35L60 59V112L10 87Z" fill="#d49e5e"/>
    <path d="M110 35L60 59V112L110 87Z" fill="#ad773c"/>
    <path d="M30 26L40 21L90 44.5L80 49.5Z" fill="#fbe5bd"/>
    <path d="M80 49.5L90 44.5V63L80 68Z" fill="#dcc08f"/>
    <path d="M10 35L60 59L110 35" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.5"/>
    <g transform="matrix(1 .48 0 1 0 0)" fill="none" stroke="#7a4d1f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M26 58V41M20 47L26 40L32 47M42 58V41M36 47L42 40L48 47M19 65H49"/>
    </g>
    <path d="M60 12L110 35V87L60 112L10 87V35Z" fill="none" stroke="#6b4318" stroke-width="2.5" stroke-linejoin="round"/>`,

  defter: `
    <g transform="rotate(6 60 60)">
      <rect x="30" y="14" width="74" height="98" rx="8" fill="#3b3f87"/>
      <rect x="28" y="12" width="72" height="96" rx="5" fill="#f6f1e4"/>
      <path d="M100 18V104M97 18V106" stroke="#cfc7b2" stroke-width="1.5"/>
      ${hacim("M32 9H88Q95 9 95 16V99Q95 106 88 106H32Q25 106 25 99V16Q25 9 32 9Z", "#6f7bf2", "#343a86", "egik")}
      <path d="M32 9H40V106H32Q25 106 25 99V16Q25 9 32 9Z" fill="#000" fill-opacity=".16"/>
      <rect x="47" y="24" width="40" height="28" rx="4" fill="#fff"/>
      <path d="M52 34H82M52 43H72" stroke="#9aa3d8" stroke-width="3" stroke-linecap="round"/>
      <path d="${yildizYolu(68, 77, 14)}" fill="url(#yildizRengi)" stroke="#c46f00" stroke-width="2" stroke-linejoin="round"/>
      ${[20, 34, 48, 62, 76, 90].map(y => `
        <path d="M34 ${y + 3}H22" stroke="#59607c" stroke-width="6" stroke-linecap="round"/>
        <path d="M33 ${y + 2}H22" stroke="#e3e8f5" stroke-width="2.5" stroke-linecap="round"/>`).join("")}
    </g>`,

  camSise: `
    ${hacim("M51 14H69V36C69 47 83 50 83 65V104Q83 113 74 113H46Q37 113 37 104V65C37 50 51 47 51 36Z", "#3fb068", "#17603a")}
    <path d="M42 66V104M78 66V104" stroke="#0f5230" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>
    <rect x="37" y="68" width="46" height="31" fill="#fff6dc"/>
    <rect x="37" y="68" width="46" height="31" fill="url(#silindir)" opacity=".5"/>
    <path d="M37 71H83M37 96H83" stroke="#d9a441" stroke-width="2"/>
    <path d="M49 91Q47 75 70 75Q71 92 53 91Q58 83 65 80" fill="#58b368" stroke="#17603a" stroke-width="1.5"/>
    ${hacim("M50 6H70Q73 6 73 9V15Q73 18 70 18H50Q47 18 47 15V9Q47 6 50 6Z", "#e0b04c", "#7d5a17")}
    ${parlama("M56 24V37")}
    ${parlama("M45 60Q43 62 43 65", 5)}
    ${parlama("M45 104V106", 5)}`,

  kavanoz: `
    ${hacim("M30 33H90Q101 41 101 54V99Q101 113 87 113H33Q19 113 19 99V54Q19 41 30 33Z", "#c5ecf7", "#4a8ea6")}
    <path d="M24 90Q40 82 60 89T96 87V98Q96 108 86 108H34Q24 108 24 98Z" fill="#e23b57"/>
    <path d="M24 90Q40 82 60 89T96 87" fill="none" stroke="#ff8a9c" stroke-width="3"/>
    <rect x="35" y="51" width="50" height="37" rx="7" fill="#fffdf5" stroke="#e6cfa0" stroke-width="2"/>
    <path d="M60 83Q46 74 49 66Q52 60 60 63Q68 60 71 66Q74 74 60 83Z" fill="#ee3e55"/>
    <path d="M52 62L60 65L68 62L64 57H56Z" fill="#4caf50"/>
    <path d="M55 70v2M60 74v2M65 70v2" stroke="#ffe08a" stroke-width="2" stroke-linecap="round"/>
    ${hacim("M30 12H90Q95 12 95 17V29Q95 34 90 34H30Q25 34 25 29V17Q25 12 30 12Z", "#ff5d5d", "#94222b")}
    <path d="M35 14V32M45 14V32M55 14V32M65 14V32M75 14V32M85 14V32" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>
    ${parlama("M27 55V84", 5)}
    ${parlama("M92 52V60", 4)}`,

  soda: `
    ${hacim("M50 22H70V42C70 53 82 57 82 71V104Q82 113 73 113H47Q38 113 38 104V71C38 57 50 53 50 42Z", "#7fe0c0", "#1f7d64")}
    <g fill="#fff" fill-opacity=".8">
      <circle cx="56" cy="50" r="2.5"/><circle cx="64" cy="44" r="2"/><circle cx="62" cy="57" r="3"/>
      <circle cx="47" cy="105" r="2.5"/><circle cx="73" cy="104" r="3"/><circle cx="65" cy="107" r="2"/>
    </g>
    <circle cx="60" cy="82" r="18" fill="#fff" stroke="#1f7de0" stroke-width="3"/>
    <path d="M43 86Q51 80 60 86T77 86Q74 99 60 99T43 86Z" fill="#5ab8ff"/>
    <text x="60" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#14529c">SODA</text>
    ${hacim("M46 23L48 10Q60 4 72 10L74 23l-3.5-3-3.5 3-3.5-3-3.5 3-3.5-3-3.5 3-3.5-3Z", "#ff5252", "#8f1f28")}
    ${parlama("M55 28V41")}
    ${parlama("M44 70V92", 5)}`,

  suSisesi: `
    ${hacim("M50 20H70L72 28Q87 34 87 48V73Q83 77 87 81V88Q83 92 87 96V103Q87 113 77 113H43Q33 113 33 103V96Q37 92 33 88V81Q37 77 33 73V48Q33 34 48 28Z", "#b5e2ff", "#3a7fb5")}
    <path d="M36 77H84M36 92H84M45 113V104M60 113V103M75 113V104" stroke="#3a7fb5" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="33" y="43" width="54" height="29" fill="#1f7fe8"/>
    <path d="M33 62Q46 54 60 62T87 60V72H33Z" fill="#7fd0ff"/>
    <rect x="33" y="43" width="54" height="29" fill="url(#silindir)" opacity=".6"/>
    <path d="M60 45Q69 56 69 61A9 9 0 0 1 51 61Q51 56 60 45Z" fill="#fff"/>
    <path d="M56 62Q57 66 61 66" fill="none" stroke="#1f7fe8" stroke-width="2.5" stroke-linecap="round"/>
    ${hacim("M50 6H70Q73 6 73 9V19H47V9Q47 6 50 6Z", "#2f7de0", "#174a8c")}
    <path d="M53 9V17M58 9V17M63 9V17M68 9V17" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>
    <rect x="45" y="20" width="30" height="5" rx="2.5" fill="#5aa0f5" stroke="#174a8c" stroke-width="1.5"/>
    ${parlama("M41 82V87")}
    ${parlama("M41 97V104")}
    ${parlama("M46 34Q41 37 41 41")}`,

  sampuan: `
    <path d="M44 7H73Q80 7 80 14V18H46Q39 18 37 25L30 22Q31 7 44 7Z" fill="#fff" stroke="#8a4a6e" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="56" y="18" width="8" height="12" fill="#e9d9e4" stroke="#8a4a6e" stroke-width="2"/>
    ${hacim("M47 28H73Q76 28 76 31V40H44V31Q44 28 47 28Z", "#ffffff", "#8a4a6e")}
    ${hacim("M43 39H77Q89 39 89 51V101Q89 113 77 113H43Q31 113 31 101V51Q31 39 43 39Z", "#ff7eb6", "#97315f")}
    <rect x="40" y="54" width="40" height="44" rx="10" fill="#fff" fill-opacity=".95"/>
    <text x="60" y="92" text-anchor="middle" font-size="8" font-weight="800" fill="#97315f">Şampuan</text>
    <g stroke="#3a94d6" stroke-width="1.5">
      <circle cx="54" cy="71" r="8" fill="#bfe8ff"/><circle cx="67" cy="67" r="6" fill="#d9f2ff"/><circle cx="67" cy="78" r="4" fill="#bfe8ff"/>
    </g>
    <path d="M50 69Q51 66 54 66M64 66Q65 64 67 64" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    ${parlama("M36 52V84", 4)}`,

  deterjan: `
    ${hacim("M38 29H65Q74 29 80 36L99 55Q104 60 104 68V100Q104 113 91 113H29Q16 113 16 100V51Q16 29 38 29ZM75 50Q73 48 73 51V77Q73 80 76 80H88Q91 80 91 77V69Q91 65 88 62Z", "#ff9340", "#97450c")}
    <path d="M78 40L98 60" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>
    <rect x="25" y="55" width="42" height="46" rx="9" fill="#fff"/>
    <path d="${yildizYolu(46, 75, 17)}" fill="#2f7de0"/>
    <path d="${yildizYolu(46, 75, 9)}" fill="#ffe14d"/>
    <circle cx="33" cy="92" r="4" fill="#9adcff"/><circle cx="58" cy="93" r="5" fill="#9adcff"/><circle cx="60" cy="62" r="3" fill="#9adcff"/>
    ${hacim("M36 7H60Q65 7 65 12V30H31V12Q31 7 36 7Z", "#2f7de0", "#174a8c")}
    <path d="M38 11V28M45 11V28M52 11V28M59 11V28" stroke="#fff" stroke-opacity=".4" stroke-width="2.5"/>
    ${parlama("M22 52V88", 4)}`
};

function atikSvg(cizimAdi) {
  return `<svg viewBox="0 0 120 120" aria-hidden="true">${ATIK_CIZIMLERI[cizimAdi]}</svg>`;
}

// ---- Geri dönüşüm kutuları (120 x 150) ----
// Renkler stil.css içindeki .kagit, .cam ve .plastik sınıflarından gelir.
// Kapağın açılması ve yüz ifadesi de CSS sınıflarıyla değişir.
function kutuSvg(yazi) {
  return `
  <svg viewBox="0 0 120 150" aria-hidden="true">
    <ellipse cx="60" cy="143" rx="54" ry="7" fill="#000" fill-opacity=".25"/>
    <g fill="#2c3440"><circle cx="31" cy="136" r="10"/><circle cx="89" cy="136" r="10"/></g>
    <g fill="#aab4c2"><circle cx="31" cy="136" r="4"/><circle cx="89" cy="136" r="4"/></g>
    <rect x="14" y="26" width="92" height="20" rx="6" fill="#1c232d"/>
    <path d="M13 40H107L98 130Q97 139 88 139H32Q23 139 22 130Z" fill="var(--kutu)"/>
    <path d="M13 40H107L98 130Q97 139 88 139H32Q23 139 22 130Z" fill="url(#silindir)"
      stroke="var(--kutuKoyu)" stroke-width="2.5"/>
    <rect x="8" y="36" width="104" height="13" rx="6.5" fill="var(--kutuAcik)" stroke="var(--kutuKoyu)" stroke-width="2.5"/>
    <rect x="13" y="38.5" width="94" height="4" rx="2" fill="#fff" fill-opacity=".45"/>

    <g class="gozler">
      <g fill="#fff" stroke="var(--kutuKoyu)" stroke-width="2"><ellipse cx="44" cy="69" rx="10" ry="12"/><ellipse cx="76" cy="69" rx="10" ry="12"/></g>
      <g fill="#1c232d"><circle cx="45" cy="70" r="6"/><circle cx="75" cy="70" r="6"/></g>
      <g fill="#fff"><circle cx="47.5" cy="67" r="2.2"/><circle cx="77.5" cy="67" r="2.2"/></g>
    </g>
    <g fill="#ff6f91" fill-opacity=".55"><ellipse cx="32" cy="84" rx="6" ry="4"/><ellipse cx="88" cy="84" rx="6" ry="4"/></g>
    <g stroke="#1c232d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path class="agiz normal" d="M51 85Q60 93 69 85" fill="none"/>
      <path class="agiz mutlu" d="M49 83H71Q70 97 60 97T49 83Z" fill="#c2334d"/>
      <path class="agiz uzgun" d="M51 92Q60 83 69 92" fill="none"/>
    </g>

    <rect x="26" y="103" width="68" height="25" rx="8" fill="#fff" stroke="var(--kutuKoyu)" stroke-width="2"/>
    <text x="60" y="121.5" text-anchor="middle" font-size="18" font-weight="800" fill="#1c2b3a">${yazi}</text>

    <g class="kapak">
      <path d="M46 14V9Q46 4 51 4H69Q74 4 74 9V14" fill="none" stroke="var(--kutuKoyu)" stroke-width="5"/>
      <path d="M6 37Q6 13 28 13H92Q114 13 114 37Z" fill="var(--kutuAcik)"/>
      <path d="M6 37Q6 13 28 13H92Q114 13 114 37Z" fill="url(#silindir)" stroke="var(--kutuKoyu)" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M20 21Q24 18 30 18H66" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function yildizSvg(doluMu) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="${yildizYolu(50, 53, 46)}" fill="${doluMu ? "url(#yildizRengi)" : "#b9c4cf"}"
      stroke="${doluMu ? "#b85f00" : "#7e8c99"}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M36 42L46 38L50 27" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

// ---- Arka plan sahnesi (2400 x 500, ortası x = 800) ----
// Renkler stil.css içindeki seviye temalarından gelir.

function agac(x, y, boy) {
  return `<g transform="translate(${x} ${y}) scale(${boy})">
    <ellipse cx="0" cy="2" rx="34" ry="6" fill="#000" fill-opacity=".15"/>
    <path d="M-6 2L-4 -46H4L6 2Z" fill="var(--govde)"/>
    <path d="M0 -26L14 -42" stroke="var(--govde)" stroke-width="4"/>
    <g fill="var(--agac)"><circle cx="-20" cy="-54" r="20"/><circle cx="20" cy="-54" r="21"/><circle cx="0" cy="-76" r="27"/></g>
    <g fill="var(--agacAcik)"><circle cx="-7" cy="-83" r="16"/><circle cx="-24" cy="-60" r="11"/><circle cx="16" cy="-62" r="11"/></g>
  </g>`;
}

function cam(x, y, boy) {
  return `<g transform="translate(${x} ${y}) scale(${boy})">
    <rect x="-4" y="-14" width="8" height="16" fill="var(--govde)"/>
    <path d="M0 -104L20 -66H11L28 -40H16L34 -12H-34L-16 -40H-28L-11 -66H-20Z" fill="var(--agac)"/>
    <path d="M0 -104L-20 -66H-11L-28 -40H-16L-34 -12H-12L0 -60Z" fill="var(--agacAcik)"/>
  </g>`;
}

function bina(x, en, boy) {
  let pencereler = "";
  for (let py = 330 - boy + 14; py < 312; py += 20) {
    for (let px = x + 9; px < x + en - 12; px += 16) {
      const isikVar = (px * 7 + py * 3) % 5 !== 0;   // bazı pencereler karanlık kalsın
      pencereler += `<rect x="${px}" y="${py}" width="8" height="11" rx="1" fill="var(--pencere)" fill-opacity="${isikVar ? 1 : .25}"/>`;
    }
  }
  return `<rect x="${x}" y="${330 - boy}" width="${en}" height="${boy + 40}" rx="3" fill="var(--bina)"/>
    <rect x="${x + en * 0.7}" y="${330 - boy}" width="${en * 0.3}" height="${boy + 40}" fill="#000" fill-opacity=".1"/>${pencereler}`;
}

// Çatısında güneş paneli olan ev.
function ev(x, y) {
  return `<g transform="translate(${x} ${y})">
    <rect x="-34" y="-44" width="68" height="46" fill="var(--duvar)"/>
    <rect x="10" y="-44" width="24" height="46" fill="#000" fill-opacity=".08"/>
    <path d="M-44 -42L-22 -76H22L44 -42Z" fill="var(--cati)"/>
    <path d="M-28 -48L-15 -70H15L28 -48Z" fill="#234a8f"/>
    <path d="M-21 -59H21M-9 -70L-12 -48M9 -70L12 -48" stroke="#8fc0ff" stroke-width="2"/>
    <rect x="-24" y="-32" width="16" height="16" rx="2" fill="var(--pencere)" stroke="#fff" stroke-width="2.5"/>
    <rect x="8" y="-30" width="16" height="32" rx="2" fill="#8a5a34"/><circle cx="20" cy="-14" r="1.8" fill="#ffd966"/>
  </g>`;
}

function cicek(x, y, renk) {
  return `<g transform="translate(${x} ${y})"><path d="M0 0V-10" stroke="var(--cimKoyu)" stroke-width="2.5"/>
    <g fill="${renk}"><circle cx="-4" cy="-13" r="3.5"/><circle cx="4" cy="-13" r="3.5"/><circle cx="0" cy="-17" r="3.5"/><circle cx="0" cy="-9" r="3.5"/></g>
    <circle cx="0" cy="-13" r="2.5" fill="#ffe14d"/></g>`;
}

function lamba(x, y) {
  return `<g transform="translate(${x} ${y})"><circle class="lambaIsigi" cx="0" cy="-92" r="52" fill="url(#lambaIsik)"/>
    <path d="M0 0V-84" stroke="#3b4656" stroke-width="5"/><path d="M-9 0H9" stroke="#3b4656" stroke-width="6" stroke-linecap="round"/>
    <path d="M-10 -84H10L7 -102H-7Z" fill="var(--lamba)" stroke="#3b4656" stroke-width="3" stroke-linejoin="round"/></g>`;
}

function sahneSvg() {
  const binalar = [
    [-380, 70, 120], [-300, 56, 170], [-170, 80, 110], [-40, 60, 150], [30, 74, 105], [170, 60, 165], [240, 80, 120],
    [390, 58, 150], [460, 72, 100], [600, 56, 128], [664, 48, 96], [880, 50, 110], [938, 60, 142],
    [1070, 76, 112], [1160, 58, 160], [1300, 80, 105], [1390, 56, 150], [1520, 74, 120], [1680, 60, 160], [1750, 80, 110], [1900, 64, 140]
  ];
  const agaclar = [
    [-330, 372, .9], [-120, 380, 1], [60, 372, .85], [330, 380, 1], [520, 374, .85], [632, 392, .95],
    [968, 388, 1], [1140, 376, .85], [1370, 384, 1], [1600, 374, .9], [1830, 382, 1]
  ];
  const camlar = [[-220, 376, .8], [180, 378, .9], [440, 384, .8], [690, 376, .62], [1050, 382, .9], [1250, 378, .8], [1480, 380, .9], [1720, 378, .85]];
  const renkler = ["#ff7eb6", "#ffffff", "#ff9340", "#b48cff"];
  let cicekler = "";
  for (let i = 0; i < 60; i++) {
    cicekler += cicek(-390 + i * 40 + (i * 17) % 23, 416 + (i * 29) % 34, renkler[i % renkler.length]);
  }
  let taslar = "";
  for (let x = -400; x < 2000; x += 60) taslar += `M${x} 462L${x - 14} 500`;

  return `<svg viewBox="-400 0 2400 500" aria-hidden="true">
    <path d="M-400 240Q-260 130 -110 225T160 205T440 220T690 190T960 215T1230 190T1500 220T1760 195T2000 230V500H-400Z" fill="var(--dag)"/>
    ${binalar.map(b => bina(...b)).join("")}
    <path d="M-400 335Q-180 280 60 325T520 318T960 322T1420 316T2000 325V500H-400Z" fill="var(--tepe)"/>
    <g stroke="var(--direk)" stroke-linecap="round"><path d="M748 335V190" stroke-width="6"/><path d="M858 335V228" stroke-width="5"/>
      <path d="M250 335V180" stroke-width="6"/><path d="M1330 335V185" stroke-width="6"/></g>
    ${camlar.map(c => cam(...c)).join("")}
    ${ev(790, 382)}${ev(400, 384)}${ev(1200, 384)}
    ${agaclar.map(a => agac(...a)).join("")}
    <path d="M-400 392Q-100 366 200 386T800 384T1400 386T2000 380V500H-400Z" fill="var(--cim)"/>
    <path d="M-400 392Q-100 366 200 386T800 384T1400 386T2000 380" fill="none" stroke="var(--agacAcik)" stroke-width="5"/>
    ${lamba(715, 420)}${lamba(905, 420)}${lamba(480, 420)}${lamba(1130, 420)}
    ${cicekler}
    <rect x="-400" y="454" width="2400" height="46" fill="var(--yol)"/>
    <rect x="-400" y="454" width="2400" height="7" fill="#fff" fill-opacity=".4"/>
    <path d="${taslar}" stroke="#000" stroke-opacity=".1" stroke-width="3"/>
  </svg>`;
}

// Rüzgâr türbininin dönen kanatları. Ayrı durur, böylece telefon yalnızca bunu yeniden çizer.
function pervaneSvg() {
  const kanat = `<path d="M-3 0Q-8 -20 0 -62Q5 -20 3 0Z" fill="#fff" stroke="#9fb3c4" stroke-width="1.5"/>`;
  return `<svg viewBox="-65 -65 130 130" aria-hidden="true">
    ${[0, 120, 240].map(aci => `<g transform="rotate(${aci})">${kanat}</g>`).join("")}<circle r="6" fill="#dfe8ef" stroke="#9fb3c4" stroke-width="2"/></svg>`;
}

function bulutSvg() {
  return `<svg viewBox="0 0 200 90" aria-hidden="true">
    <g fill="var(--bulut)"><circle cx="55" cy="55" r="30"/><circle cx="95" cy="40" r="38"/><circle cx="140" cy="52" r="32"/><rect x="25" y="50" width="150" height="35" rx="17"/></g>
    <path d="M30 78Q100 90 170 76" fill="none" stroke="#000" stroke-opacity=".06" stroke-width="10" stroke-linecap="round"/>
    <path d="M72 26Q84 10 104 12" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="6" stroke-linecap="round"/></svg>`;
}

if (typeof module !== "undefined") module.exports = { ATIK_CIZIMLERI };
