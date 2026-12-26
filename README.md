# Çöp Avcıları

Atıkları süre bitmeden doğru geri dönüşüm kutusuna taşıdığın üç seviyeli oyun. Telefona uygulama gibi kurulur, internetsiz de çalışır.

**Oyna:** https://alaz1216.github.io/cop-avcilari/

| Başlangıç | 1. seviye | 2. seviye | 3. seviye | Sonuç |
|---|---|---|---|---|
| ![Başlangıç ekranı](docs/ekranlar/baslangic.png) | ![Gündüz geçen birinci seviye](docs/ekranlar/oyun.png) | ![Gün batımında geçen ikinci seviye](docs/ekranlar/seviye2.png) | ![Gece geçen üçüncü seviye](docs/ekranlar/seviye3.png) | ![Sonuç ekranı](docs/ekranlar/sonuc.png) |

## Nasıl oynanır?

Atığı parmağınla veya fareyle kâğıt, cam ya da plastik kutusuna sürükle. Kutuya dokunarak da seçebilirsin.

- Doğru kutu **+10**, yanlış kutu **−5** puan. Yanlışta aynı atık kalır.
- Bütün atıkları ayırınca sonraki seviyeye geçersin.
- Hatasız biten seviye 3 yıldız, en çok iki hatayla biten 2 yıldız, diğerleri 1 yıldız alır.
- Süre biterse aynı seviyeyi yeniden denersin. Skor o seviyenin başındaki değere döner.

| Seviye | Atık | Süre | Sahne |
|---|---|---|---|
| 1 | 8 | 45 sn | Gündüz |
| 2 | 10 | 35 sn | Gün batımı |
| 3 | 12 | 25 sn | Gece |

## Telefona kurma

Önce yukarıdaki oyun adresini aç.

- **iPhone (Safari):** Paylaş > Ana Ekrana Ekle
- **Android (Chrome):** ⋮ menüsü > Ana ekrana ekle veya Uygulamayı yükle

## Bilgisayarda çalıştırma

Projeyi indir (**Code > Download ZIP**), klasöre çıkar ve `index.html` dosyasına çift tıkla. Kurulum gerekmez.

Kural testlerini çalıştırmak için Node.js 20 veya üstü gerekir:

```
npm test
```

## Dosyalar

| Dosya | Görevi |
|---|---|
| `index.html` | Başlangıç, oyun ve sonuç ekranları |
| `css/stil.css` | Ekranların yerleşimi, düğmeler, kutuların hareketi |
| `css/sahne.css` | Arka plan ve seviye temaları |
| `js/veriler.js` | Atık listesi |
| `js/kurallar.js` | Seviyeler, puan, yıldız ve rastgele atık seçimi |
| `js/cizimler.js` | Atık, kutu ve arka plan çizimleri (SVG) |
| `js/efektler.js` | Konfeti, uçan puan ve diğer hareketler |
| `js/oyun.js` | Süre, sürükle-bırak ve ekran geçişleri |
| `sw.js`, `manifest.webmanifest` | Telefona kurma ve internetsiz çalışma |
| `test/` | Kural testleri |
| `docs/` | [Plan](docs/PLAN.md), [tasarım](docs/TASARIM.md), [test kaydı](docs/TEST.md), [bakım notu](docs/BAKIM.md) |

## Ekip görevleri

Görev paylaşımı [plan belgesinde](docs/PLAN.md).

## Yapay zekâ kullanımı

Kod, çizimler, testler ve belgeler Claude Code ile hazırlandı.

## Yazı tipi

[Baloo 2](https://github.com/EkType/Baloo2), SIL Open Font License 1.1 ile kullanılıyor. Lisans metni `yazitipi/LISANS.txt` dosyasında.

## Veri

Oyun kişisel bilgi istemez ve hiçbir yere veri göndermez. Yalnızca en yüksek skor, oynanan cihazda saklanır.
