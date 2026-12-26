# Bakım notu

## 1.1.0

**Görseller yenilendi**

- **Geri bildirim:** İlk sürümün grafikleri çok sade bulundu.
- **Değişiklik:** Atıklar ve kutular yeniden çizildi. Şehir ve park arka planı, üç seviye teması, konfeti, uçan puanlar, süre çubuğu ve yıldızlar eklendi. Puan ve seviye kuralları aynı kaldı.

**Yenileme sırasında bulunan sorun: dar ekranda sayfa yana kayıyordu**

- **Neden:** 320 piksel genişlikte, atığın arkasında dönen ışık demetinin köşeleri ekranın dışına taşıyordu.
- **Çözüm:** `css/stil.css` içinde dönen parça, taşanı gizleyen sabit bir dairenin içine alındı.
- **Tekrar test:** Altı ekran boyutunda ve üç ekranda taşma kalmadı.

**Konfeti sonraki seviyeye taşıyordu**

- **Sorun:** "Sonraki seviye"ye hemen basılınca önceki konfeti atığın üzerine yağmaya devam ediyordu.
- **Çözüm:** Seviye başlarken `efektleriTemizle()` çağrılıyor.
- **Tekrar test:** Yeni seviye açıldığında ekranda efekt kalmadı.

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

`sw.js` içindeki `KAYIT_ADI` sürümünü artırın (örneğin `v2` → `v3`). Yeni dosya eklediyseniz `DOSYALAR` listesine de yazın.
