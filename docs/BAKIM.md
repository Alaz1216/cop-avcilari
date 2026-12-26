# Bakım notu

## 1.0.0

**1. Hızlı sürüklemeden sonraki dokunuş kayboluyordu**

- **Sorun:** Atık hızlıca sürüklenip hemen ardından bir kutuya veya düğmeye dokunulunca dokunuş sayılmıyordu.
- **Neden:** Tarayıcı hızlı sürüklemeyi sayfa kaydırması sanıyor, sonraki dokunuşu da kaydırmayı durdurma isteği olarak yorumluyordu.
- **Çözüm:** `js/oyun.js` içinde atığın `touchstart` olayında `preventDefault()` çağrıldı.
- **Tekrar test:** Sürüklemeden 0, 150 ve 500 ms sonra yapılan dokunuşların hepsi sayıldı.

**2. Yatay telefonda "Başla" düğmesi görünmüyordu**

- **Sorun:** 667×375 boyutunda düğme ekranın altında kalıyordu.
- **Çözüm:** `css/stil.css` içinde yüksekliği 480 pikselden az olan ekranlarda resim gizlendi ve boşluklar azaltıldı.
- **Tekrar test:** Düğme kaydırmadan göründü.

## Oyunu güncellerken

`sw.js` içindeki `KAYIT_ADI` sürümünü artırın (`v1` → `v2`). Yeni dosya eklediyseniz `DOSYALAR` listesine de yazın.
