// Oyundaki atıklar. Yeni atık eklemek için listeye bir satır eklemek yeterli.
// ad: atığın adı, gorevAdi: "... doğru kutuya taşı" cümlesindeki hâli,
// tur: hangi kutuya ait olduğu, cizim: SVG resmi
const ATIKLAR = [
  { ad: "Gazete", gorevAdi: "Gazeteyi", tur: "kagit", cizim: `
    <rect x="16" y="12" width="68" height="76" rx="4" fill="#f4f1e8" stroke="#1a2733" stroke-width="4"/>
    <rect x="25" y="21" width="50" height="10" fill="#1a2733"/>
    <rect x="25" y="39" width="22" height="20" fill="#9aa7b1"/>
    <path d="M54 41h21M54 49h21M54 57h21M25 68h50M25 77h50" stroke="#1a2733" stroke-width="3"/>` },
  { ad: "Karton kutu", gorevAdi: "Karton kutuyu", tur: "kagit", cizim: `
    <path d="M14 36L50 20L86 36V76L50 92L14 76Z" fill="#c99257" stroke="#1a2733" stroke-width="4" stroke-linejoin="round"/>
    <path d="M14 36L50 52L86 36M50 52V92" fill="none" stroke="#1a2733" stroke-width="4" stroke-linejoin="round"/>
    <path d="M32 28L68 44V56" fill="none" stroke="#f0d9b5" stroke-width="7"/>` },
  { ad: "Eski defter", gorevAdi: "Eski defteri", tur: "kagit", cizim: `
    <rect x="22" y="12" width="60" height="76" rx="5" fill="#7fa8dd" stroke="#1a2733" stroke-width="4"/>
    <rect x="38" y="26" width="34" height="20" rx="2" fill="white"/>
    <path d="M43 33h24M43 40h16" stroke="#1a2733" stroke-width="2.5"/>
    <path d="M15 24h14M15 40h14M15 56h14M15 72h14" stroke="#1a2733" stroke-width="4" stroke-linecap="round"/>` },

  { ad: "Cam şişe", gorevAdi: "Cam şişeyi", tur: "cam", cizim: `
    <path d="M42 10H58V34C58 42 70 44 70 56V84Q70 92 62 92H38Q30 92 30 84V56C30 44 42 42 42 34Z" fill="#5fae6d" stroke="#1a2733" stroke-width="4"/>
    <rect x="30" y="58" width="40" height="20" fill="#f4f1e8" stroke="#1a2733" stroke-width="3"/>
    <path d="M40 10H60" stroke="#1a2733" stroke-width="7" stroke-linecap="round"/>` },
  { ad: "Cam kavanoz", gorevAdi: "Cam kavanozu", tur: "cam", cizim: `
    <path d="M28 28H72Q80 36 80 46V82Q80 91 71 91H29Q20 91 20 82V46Q20 36 28 28Z" fill="#cdeaf0" stroke="#1a2733" stroke-width="4"/>
    <rect x="25" y="11" width="50" height="16" rx="4" fill="#b8c2ca" stroke="#1a2733" stroke-width="4"/>
    <path d="M32 46V76" stroke="white" stroke-width="7" stroke-linecap="round"/>` },
  { ad: "Soda şişesi", gorevAdi: "Soda şişesini", tur: "cam", cizim: `
    <path d="M43 18H57V36Q68 44 68 58V84Q68 91 61 91H39Q32 91 32 84V58Q32 44 43 36Z" fill="#8fd3b0" stroke="#1a2733" stroke-width="4"/>
    <rect x="40" y="9" width="20" height="10" rx="2" fill="#d64545" stroke="#1a2733" stroke-width="3"/>
    <circle cx="50" cy="67" r="11" fill="white" stroke="#1a2733" stroke-width="3"/>` },

  { ad: "Plastik su şişesi", gorevAdi: "Plastik su şişesini", tur: "plastik", cizim: `
    <path d="M42 20H58L68 38V86Q68 92 62 92H38Q32 92 32 86V38Z" fill="#cfe8fb" stroke="#1a2733" stroke-width="4" stroke-linejoin="round"/>
    <rect x="40" y="8" width="20" height="12" rx="2" fill="#2f7fd1" stroke="#1a2733" stroke-width="3"/>
    <rect x="32" y="46" width="36" height="18" fill="#2f7fd1" stroke="#1a2733" stroke-width="3"/>
    <path d="M34 73h32M34 82h32" stroke="#7fb2dc" stroke-width="3"/>` },
  { ad: "Şampuan kutusu", gorevAdi: "Şampuan kutusunu", tur: "plastik", cizim: `
    <rect x="26" y="34" width="48" height="58" rx="10" fill="#e58fb5" stroke="#1a2733" stroke-width="4"/>
    <path d="M50 34V20M50 14H70V21" fill="none" stroke="#1a2733" stroke-width="6" stroke-linejoin="round"/>
    <rect x="40" y="25" width="20" height="9" fill="#f4f1e8" stroke="#1a2733" stroke-width="3"/>
    <rect x="35" y="52" width="30" height="22" rx="4" fill="white"/>` },
  { ad: "Deterjan bidonu", gorevAdi: "Deterjan bidonunu", tur: "plastik", cizim: `
    <path d="M30 26H54L78 46V84Q78 92 70 92H28Q20 92 20 84V38Q20 26 30 26Z" fill="#f08a3c" stroke="#1a2733" stroke-width="4" stroke-linejoin="round"/>
    <path d="M56 42L67 51V64H56Z" fill="#e8f3e3" stroke="#1a2733" stroke-width="3" stroke-linejoin="round"/>
    <rect x="28" y="10" width="22" height="16" rx="3" fill="#2f5da8" stroke="#1a2733" stroke-width="4"/>
    <rect x="29" y="58" width="22" height="22" rx="3" fill="white"/>` }
];

const KUTU_ADLARI = { kagit: "kâğıt", cam: "cam", plastik: "plastik" };

// Testler Node.js ile çalışırken bu dosyayı kullanabilsin diye.
if (typeof module !== "undefined") module.exports = { ATIKLAR, KUTU_ADLARI };
