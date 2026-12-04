# Ofsetcenter V38 — ilerleme

- V37 korunuyor; kaynak blob: 59efc06c8a95493ba413928d54b3bed2080d5f38.
- 38 CSS bloğu doğrulandı. CSS içinde URL veya @import bulunmadı.
- CSS ayrıştırma denemesi yapıldı; büyük HTML aktarımı bağlantı hatası verdi. V38 henüz yayımlanmadı.
- Sonraki işlem: küçük bir otomasyon betiğiyle V37 kaynak dosyasından V38 HTML ve 38 CSS dosyasını depo içinde üretmek, ardından önizleme testi.
- main dalına dokunma.

## 2026-12-03
- V38 HTML and 38 CSS files generated and present.
- NEXT_TASK.md created.
- Automated reproducibility workflow added in e812242d96995e666618b85afa75f8f77b4dd936. No push run returned yet; verification pending.
- Production unchanged.

- GitHub integrity workflow succeeded for 215afc06a7233f78adaa5b489b73a582384baf44. Vercel preview READY; HTML and CSS blocks 01 and 38 returned HTTP 200. Preview: https://ofsetcenter-598mk2smc-ibos2.vercel.app/ofsetcenter-v38.html. Browser visual and interaction checks remain pending. Main unchanged.

- Catalog: existing 15 categories and 246 product/service entries extracted to assets/v38/catalog/categories.json (91fddcf). Four menu aliases normalized. Next: build standalone category listing/detail UI using JSON, then preview and browser tests. Production unchanged; V38 visual approval still pending.

- V38 katalog arayüzü eklendi. 15 kategori, alt grup bazlı ürün listeleri, Türkçe kategori içi arama ve 246 ürün/hizmet bağlantısı işlev testlerinden geçti. Katalog adresi `ofsetcenter-katalog.html`.
- Vercel önizlemesi hazır (a5765ee). Katalog HTML, JavaScript ve JSON dosyaları HTTP 200 döndürdü. Tarayıcı Vercel oturumu istediğinden görsel kontrol bekliyor. https://ofsetcenter-74mvf0vkd-ibos2.vercel.app/ofsetcenter-katalog.html

- Kullanıcının ekran görüntüsünde 15 kategori masaüstünde görüntülendi. Standart Kartvizit için adet, ölçü, kâğıt ve baskı seçimine göre örnek toplam hesaplayan pilot ürün detayı eklendi.
- Standart Kartvizit fiyat hesabında 24 örnek kombinasyon geçti. Vercel önizlemesinde ürün rotası, seçenek verisi ve JavaScript HTTP 200 döndürdü. https://ofsetcenter-cfz7wpot7-ibos2.vercel.app/ofsetcenter-katalog.html?kategori=Matbaa&grup=Kartvizitler&urun=Standart+Kartvizit

- Standart Kartvizit ekranı görsel önizleme, radyo seçenekleri, tasarım yönü ve canlı fiyat özetiyle güncellendi. Kategori bağlantıları ürün ekranında açılır panelde toplandı.

- Kartvizit pilotuna baskı türüne bağlı seçenekler, selefon, dosya kontrolü, adet fiyatları, tasarım teslim seçimi ve paylaşılabilir seçim bağlantısı eklendi. Tutarlar ve üretim kısıtları önizleme verisidir.

- Standart Kartvizit, kısa adresli statik HTML ürün sayfasına taşındı. Özgün baskı/ölçü/kaplama/fiyat içeriği, sipariş adımları, baskı dosyası rehberi, SSS ve ilgili katalog bağlantıları eklendi. Eski bağlantılar üretim seçimini koruyarak yönlenir.

- Ürün sayfası Ofsetcenter görsel kimliğiyle üç sütunlu vitrine dönüştürüldü. Ürün görseli, canlı seçim önizlemesi, sıkı baskı formu ve tasarım teslim paneli eklendi.

- Fiyat özeti sağ kolonda ilk sıraya alındı. Masaüstü baskı formu etiket ve kontrolü aynı satırda gösteriyor. Tasarım teslim seçenekleri açıklamalı seçim kartlarına dönüştürüldü.

- Kullanıcının tasarımı kullanma izni beyanıyla referans yerleşimi uygulandı. Ürün görseli solda, açılır seçimli fiyat formu ortada, tasarım teslim kartları sağda.

- Ürün sayfasına V38 ana sayfa logosu, katalog araması ve kategori navigasyonu eklendi. Miktar seçimi ve fiyat karşılaştırması ayrıldı, paylaşım fiyat formunun başlığına taşındı.

- Kartvizit vitrini V38 ana sayfanın Inter yazı tipi ve lacivert, camgöbeği, magenta kurumsal renklerine uyarlandı.

- V38 üst bölümünün sırası ürün sayfasına uygulandı. Ürün alanının sütun oranları ve tasarım kartlarının yerleşimi gönderilen referansa uyarlandı. Önizlemede çalışmayan ticari özellikler bilgi mesajıyla işaretlendi.

- Kartvizit devamına sekmeli ürün içeriği, ilgili ürünler ve kurumsal alt bölüm eklendi. İçerik kaynak HTML'de erişilebilir ve bölüm bağlantıları doğrudan açılabilir.

- Kartvizit sayfasında canlı toplam üste taşındı, adet seçimi fiyat satırlarında birleştirildi, ek ayarlar ve teslim seçenekleri sadeleştirildi. Ürün galerisi, ilgili ürün görselleri ve beş sekmeli rehber eklendi.

- Kartvizit vitrini ürün küçük görselleri, birleşik fiyat paneli, kompakt teslim seçenekleri ve daha dengeli alt bölümlerle yenilendi. V38 başlık ve ürün işlevleri korundu.

- Beş teslim kartı geri getirildi. Standart Kartvizit fiyatı birim maliyet, hizmetler, örnek KDV, kargo durumu ve paylaşılabilir KDV görünümüyle genişletildi.

- 462 px mobil ekran görüntülerine göre ürün başlığı galeri önüne, fiyat kısayolu başlığa alındı. Küçük görseller tek sıraya, bilgi sekmeleri yatay şeride, ilgili ürünler kompakt listeye geçirildi.

- Kartvizit mobil başlığı V38 kaynak düzenine uyarlandı. Menü, ortalanmış logo, sepet simgesi ve arama görünür. Kategoriler menüden açılır. Favicon eklendi.

- Mobil kartvizit referansı uygulandı: ikonlu sabit başlık, Poppins, görsel öncelikli akış, sabit canlı fiyat, ardışık ürün bilgileri, yatay ilgili ürünler ve gruplu footer.

- Mobil logo büyütüldü. Footer dört gruba ayrıldı ve referansın başlık, ayırıcı ve alt bilgi düzeni uygulandı.

- Mobil logonun görüntü yüksekliği artırıldı. Footer’a V38 sitesinde kullanılan WhatsApp desteği ve dört farklı kategoriden ürün bağlantısı eklendi.

- Kartvizit footer bağlantıları dört referans grubuna göre düzenlendi. İletişim merkezi mevcut WhatsApp desteğine bağlı, eksik sayfalar önizleme mesajı gösteriyor.

- Mobil ürün başlığı sadeleştirildi, canlı önizleme etiketlendi, seçili adet ve KDV durumu fiyat yanında gösterildi. Paylaşım fiyat özetine taşındı.
