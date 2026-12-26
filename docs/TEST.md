# Test kaydı

Tarih: 27.12.2026. Testler bilgisayardaki Google Chrome'da otomatik olarak çalıştırıldı. Dokunmatik ekran ve telefon boyutları taklit edildi, **gerçek telefonda henüz denenmedi**. Bütün testler 1.1.0 sürümünde tekrarlandı.

| No | Adım | Beklenen | Gerçek sonuç | Durum |
|---|---|---|---|---|
| 1 | Skor 0 iken gazeteyi cam kutusuna sürükle | Skor −5 olur, gazete kalır, açıklama çıkar | Skor −5, gazete kaldı, "Gazete kâğıt kutusuna atılır" yazdı | Geçti |
| 2 | Ardından gazeteyi kâğıt kutusuna sürükle | Skor 10 artar, kalan atık bir azalır | Skor 5, kalan 7 | Geçti |
| 3 | Atığı kutuların dışına bırak | Skor değişmez, atık yerine döner | Skor aynı, atık yerine döndü | Geçti |
| 4 | Atık sürüklenirken sürenin bitmesini bekle | Sonuç ekranı açılır, sonraki seçimler sayılmaz | Sonuç ekranı açıldı, skor değişmedi | Geçti |
| 5 | "Tekrar dene" düğmesine bas | Seviye baştan başlar | Skor 0, süre 45'ten başladı | Geçti |
| 6 | Üç seviyeyi hatasız bitir | 8 + 10 + 12 atık, 300 puan | 300 puan, "Tebrikler" ekranı | Geçti |
| 7 | Sayfayı yenile | En yüksek skor kalır | 300 olarak kaldı | Geçti |
| 8 | Sunucuyu kapatıp oyunu yeniden aç | Oyun internetsiz açılır | Açıldı ve başladı | Geçti |
| 9 | `index.html` dosyasını doğrudan aç, fareyle sürükle | Oyun çalışır | Skor 10 oldu, hata çıkmadı | Geçti |
| 10 | Hızlı sürüklemeden hemen sonra kutuya dokun | Dokunuş sayılır | İlk denemede sayılmadı, düzeltmeden sonra sayıldı | Düzeltildi |
| 11 | 667×375 yatay ekranda başlangıcı aç | "Başla" düğmesi görünür | İlk denemede görünmedi, düzeltmeden sonra göründü | Düzeltildi |
| 12 | 320×568 ekranda oyunu aç | Sayfa yana kaymaz | İlk denemede kaydı, düzeltmeden sonra kaymadı | Düzeltildi |
| 13 | Seviye bitince hemen "Sonraki seviye"ye bas | Önceki konfeti yeni seviyede görünmez | İlk denemede göründü, düzeltmeden sonra görünmedi | Düzeltildi |
| 14 | Safari'nin motoru WebKit'te, iPhone 13 boyutunda yanlış ve doğru kutuyu dene | Skor −5, sonra +10 değişir, görüntü bozulmaz | Skor −5, sonra 5 oldu, görüntü doğru | Geçti |
| 15 | İnternetsizken yazı tipini kontrol et | Türkçe harfli yazı tipi yüklenir | Yüklendi | Geçti |

Yerleşim testi 320×568, 390×844, 667×375, 844×390, 768×1024 ve 1280×800 boyutlarında yapıldı. Üç ekranda da taşma kalmadı.

Kurallar için ayrıca sekiz otomatik test var (`npm test`). Sekizi de geçti.

## Gerçek telefonda denenecekler

| Adım | Telefon ve tarayıcı | Sonuç |
|---|---|---|
| Ana ekrana ekle ve simgeden aç | | |
| Atığı parmakla sürükle | | |
| Uçak modunda aç | | |
