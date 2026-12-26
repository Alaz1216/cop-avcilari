# Test kaydı

Tarih: 27.12.2026. Testler bilgisayardaki Google Chrome'da otomatik olarak çalıştırıldı. Dokunmatik ekran ve telefon boyutları taklit edildi, **gerçek telefonda henüz denenmedi**.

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

11. maddedeki yerleşim testi 320×568, 390×844 ve 1280×800 boyutlarında da yapıldı ve üç ekranda da taşma çıkmadı.

Kurallar için ayrıca altı otomatik test var (`npm test`). Altısı da geçti.

## Gerçek telefonda denenecekler

| Adım | Telefon ve tarayıcı | Sonuç |
|---|---|---|
| Ana ekrana ekle ve simgeden aç | | |
| Atığı parmakla sürükle | | |
| Uçak modunda aç | | |
