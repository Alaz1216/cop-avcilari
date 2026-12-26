# Tasarım

## Kullanıcının izlediği akış

```mermaid
flowchart TD
    A[Başlangıç ekranı] -->|Başla| B[Atık gelir]
    B --> C{Hangi kutu?}
    C -->|Doğru, +10| D{Atık kaldı mı?}
    C -->|Yanlış, −5| B2[Doğru kutu açıklanır, aynı atık kalır]
    B2 --> C
    D -->|Evet| B
    D -->|Hayır| E[Seviye tamam]
    B -.->|Süre biter| F[Süre bitti]
    F -->|Tekrar dene| B
    E -->|Sonraki seviye| B
    E -->|3. seviye bitti| G[Tebrikler]
    G -->|Yeniden oyna| B
```

## Ekranlar

| Ekran | İçinde ne var? |
|---|---|
| Başlangıç | Kısa kural özeti, en yüksek skor, Başla düğmesi |
| Oyun | Üstte seviye, skor, kalan atık ve süre. Ortada atık. Altta üç kutu |
| Sonuç | Skor, doğru ve yanlış sayısı, devam düğmesi |

## Kararlar

- **Kutu renkleri:** kâğıt mavi, cam yeşil, plastik sarı. Renkleri ayırt edemeyenler için kutuların adı da yazıyor.
- **Geri bildirim:** Yanlış seçimde yalnızca puan düşmüyor, doğru kutu da yazıyor.
- **Skor eksiye inebilir:** Böylece skor sıfırken yapılan yanlış da görünür.
- **Süre uyarısı:** Son beş saniyede süre kırmızı olur.
