# Çöp Avcıları

Atıkları süre bitmeden doğru geri dönüşüm kutusuna taşıdığın üç seviyeli oyun. Telefona uygulama gibi kurulur, internetsiz de çalışır.

**Oyna:** https://alaz1216.github.io/cop-avcilari/

| Başlangıç | Oyun | Sonuç |
|---|---|---|
| ![Başlangıç ekranı](docs/ekranlar/baslangic.png) | ![Oyun ekranı](docs/ekranlar/oyun.png) | ![Sonuç ekranı](docs/ekranlar/sonuc.png) |

## Nasıl oynanır?

Atığı parmağınla veya fareyle kâğıt, cam ya da plastik kutusuna sürükle. Kutuya dokunarak da seçebilirsin.

- Doğru kutu **+10**, yanlış kutu **−5** puan. Yanlışta aynı atık kalır.
- Bütün atıkları ayırınca sonraki seviyeye geçersin.
- Süre biterse aynı seviyeyi yeniden denersin. Skor o seviyenin başındaki değere döner.

| Seviye | Atık | Süre |
|---|---|---|
| 1 | 8 | 45 sn |
| 2 | 10 | 35 sn |
| 3 | 12 | 25 sn |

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
| `css/stil.css` | Renkler ve yerleşim |
| `js/veriler.js` | Atıklar ve çizimleri |
| `js/kurallar.js` | Seviyeler, puan ve rastgele atık seçimi |
| `js/oyun.js` | Süre, sürükle-bırak ve ekran geçişleri |
| `sw.js`, `manifest.webmanifest` | Telefona kurma ve internetsiz çalışma |
| `test/` | Kural testleri |
| `docs/` | [Plan](docs/PLAN.md), [tasarım](docs/TASARIM.md), [test kaydı](docs/TEST.md), [bakım notu](docs/BAKIM.md) |

## Ekip görevleri

Görev paylaşımı [plan belgesinde](docs/PLAN.md).

## Yapay zekâ kullanımı

Kod, çizimler, testler ve belgeler Claude Code ile hazırlandı.

## Veri

Oyun kişisel bilgi istemez ve hiçbir yere veri göndermez. Yalnızca en yüksek skor, oynanan cihazda saklanır.
