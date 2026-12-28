/* Bilkar Auto — örnek (demo) veri.
   Panelden yapılan her değişiklik tarayıcı belleğinde (localStorage/IndexedDB) tutulur;
   bu dosya yalnızca ilk açılışta ve "Örnek verilere dön" komutunda okunur. */
window.BILKAR_SEED = {
  ayarlar: {
    firma: "Bilkar Auto",
    tescil: "Bilkar Otomotiv — Murat Bilecen",
    slogan: "1971'den beri",
    tel1: "0541 367 19 92",
    tel2: "0312 922 05 88",
    whatsapp: "905413671992",
    eposta: "",
    adres: "Otonomi Oto Galericileri Sitesi, D6 Blok No: 24",
    adres2: "Saracalar Mah., Akyurt / Ankara",
    harita: "Otonomi Oto Galericileri Sitesi D6 Blok No:24 Saracalar Akyurt Ankara",
    saatler: [["Pazartesi – Cumartesi", "09:00 – 18:00"], ["Pazar", "Kapalı"]],
    facebook: "https://www.facebook.com/p/Bilkar-oto-100040969676312/",
    instagram: "https://www.instagram.com/bilkarotomotiv/",
    otonomi: "https://bilkarotomotiv.otonomi.com/",
    sahibinden: "",
    heroUst: "Ankara · Otonomi · 1971'den beri",
    heroBaslik: "Üç kuşaktır aynı sözün arkasındayız.",
    heroAlt: "1971'de Elmadağ'da Tofaş bayiliğiyle başladık; 1990'dan itibaren Türkiye'de üretilen hafif ticari ve binek araçların spot pazarlamasını ve 0 km satışını yaptık. Bugün Otonomi'deki vitrinimizde ikinci el araç satışına devam ediyoruz.",
    kisaMetin: "Bilkar Auto, Ankara Otonomi'de Murat Bilecen ve oğlu Bahri Bilecen tarafından yönetilen, 1971'den beri otomotivin içinde olan bir aile şirketidir. Vitrinimizdeki her araç ekspertiz raporuyla, geçmişi ve fiyatı açıkça anlatılarak teslim edilir.",
    duyuru: ""
  },
  icerik: {
    tarihce: [
      {yil:"1971", baslik:"Türkiye'nin 003 numaralı Tofaş bayisi", kisa:"Dilek Ticaret, Elmadağ'da Tofaş yetkili bayisi olarak açılır; Murat 124 ve BMC satışı.", metin:"Bahri Bilecen, Tofaş'ın ilk bayilerinden biri olarak Elmadağ'da Dilek Ticaret'i açtı. Oğlu Murat o sırada on bir yaşındaydı ve çıraklığa bu dükkânda başladı.", foto:"assets/img/tarihce/1971-dukkan.jpg", altyazi:"1971 · Dilek Ticaret, Elmadağ. Vitrinde Murat 124, tabelada BMC kamyon ve pikapları"},
      {yil:"1989", baslik:"Bilkar Otomotiv kurulur", kisa:"Murat Bilecen, Bilkar Otomotiv'i kurar.", metin:"Gazi Üniversitesi'nden mezun olan Murat Bilecen, babasının dükkânında öğrendiği işi kendi firmasında sürdürmek üzere Bilkar Otomotiv'i kurdu.", foto:"", altyazi:""},
      {yil:"1990", baslik:"Spot pazarlama ve 0 km araç satışı", kisa:"Türkiye'de üretilen tüm hafif ticari ve binek araçların spot pazarlaması ve 0 km araç satışı başlar.", metin:"Bilkar, 1990'dan itibaren Türkiye'de üretilen tüm hafif ticari ve binek araçların spot pazarlamasını ve 0 km araç satışını yapar.", foto:"assets/img/tarihce/1990-ormak.jpg", altyazi:"1990 · Tofaş-Fiat ORMAK A.Ş. yetkili bayileri ve satış müdürleri"},
      {yil:"2016", baslik:"Spot dönemi sona erer", kisa:"Spot araç pazarlaması biter; ikinci el araç satışı sürer.", metin:"1990'da başlayan spot araç pazarlaması 2016'da sona erdi. Bilkar, ikinci el araç satışıyla yoluna devam etti.", foto:"assets/img/tarihce/2016-bil-kar.jpg", altyazi:"2016 · Bil-Kar"},
      {yil:"Bugün", baslik:"İkinci el araç satışı devam ediyor", kisa:"Otonomi D6 Blok'ta ikinci el araç satışı devam etmektedir.", metin:"Murat Bilecen ve oğlu Bahri Bilecen, Ankara Otonomi D6 Blok'taki vitrinde ikinci el araç satışını birlikte sürdürüyor.", foto:"assets/img/tarihce/otonomi-vitrin.jpg", altyazi:"Bugün · Otonomi D6 Blok, Akyurt"}
    ],
    hizmetler: [
      {ikon:"kalkan", baslik:"Ekspertiz raporu", metin:"Boya, değişen ve hasar kaydı ilk görüşmede açıkça paylaşılır. Raporu aracın başında birlikte inceleyebilirsiniz."},
      {ikon:"el", baslik:"Açık fiyat", metin:"İlanda yazan fiyat geçerlidir. Masraf ve işlem adımlarını baştan konuşuruz."},
      {ikon:"takas", baslik:"Takas", metin:"Mevcut aracınızı değerlendirir, aradaki farkı birlikte planlarız."},
      {ikon:"banka", baslik:"Kredi desteği", metin:"Taşıt kredisi başvurusunda gereken evrak ve adımlarda yardımcı oluruz."}
    ],
    sss: [
      {soru:"Araçları görmek için randevu gerekiyor mu?", cevap:"Hayır. Çalışma saatleri içinde Otonomi D6 Blok'taki vitrinimize gelebilirsiniz. Belirli bir araç için geliyorsanız önce aramanızı öneririz; araç o gün test sürüşünde ya da satılmış olabilir."},
      {soru:"Takas yapıyor musunuz?", cevap:"Evet. Aracınızın marka, model, yıl ve kilometresini “Aracınızı Satın” sayfasından gönderin ya da aracınızla birlikte gelin."},
      {soru:"Ekspertiz raporunu görebilir miyim?", cevap:"Evet. İlgilendiğiniz aracın ekspertiz bilgisini görüşmede paylaşırız."},
      {soru:"Krediyle araç alabilir miyim?", cevap:"Kredi kararı bankaya aittir. Başvuruda gereken evrak ve adımlar için size yardımcı oluruz."},
      {soru:"Aradığım araç vitrinde yok, ne yapabilirim?", cevap:"Aradığınız aracı ve bütçenizi bize yazın. Uygun bir araç geldiğinde haber verelim."}
    ]
  },
  araclar: [
    {id:"4025", kategori:"suv", marka:"Nissan", model:"Qashqai", paket:"1.3 DIG-T Sky Pack", yil:2024, km:33000, yakit:"Benzin", vites:"Otomatik", renk:"Füme", kasa:"SUV", motor:"1.3", guc:"140 hp", fiyat:2350000, durum:"vitrinde", one:true, fotolar:["assets/img/araclar/4025.jpg"], aciklama:"33.000 km'de, hatasız, boyasız. Tek elden, bakımları yetkili serviste yapılmış. Sky Pack donanım: cam tavan, 360° kamera, ProPILOT sürüş desteği.", ilce:"Akyurt"},
    {id:"4014", kategori:"otomobil", marka:"Volvo", model:"S90", paket:"2.0 D D4 Inscription Geartronic", yil:2017, km:139000, yakit:"Dizel", vites:"Otomatik", renk:"Beyaz", kasa:"Sedan", motor:"2.0", guc:"190 hp", fiyat:2275000, durum:"vitrinde", one:true, fotolar:["assets/img/araclar/4014.jpg"], aciklama:"Bakımlı, masrafsız. Inscription donanım: deri koltuk, Bowers & Wilkins ses sistemi, Pilot Assist. Ekspertiz raporu galerimizde.", ilce:"Akyurt"},
    {id:"4013", kategori:"otomobil", marka:"Renault", model:"Megane", paket:"1.3 TCe Icon", yil:2025, km:9500, yakit:"Benzin", vites:"Otomatik", renk:"Gümüş Gri", kasa:"Sedan", motor:"1.3", guc:"140 hp", fiyat:1995000, durum:"vitrinde", one:true, fotolar:["assets/img/araclar/4013.jpg"], aciklama:"Sıfır ayarında, hatasız. Icon donanım, garantisi devam ediyor.", ilce:"Akyurt"},
    {id:"4020", kategori:"otomobil", marka:"BMW", model:"3 Serisi 320i ED", paket:"Techno Plus", yil:2014, km:158000, yakit:"Benzin", vites:"Otomatik", renk:"Beyaz", kasa:"Sedan", motor:"1.6", guc:"170 hp", fiyat:1599000, durum:"vitrinde", one:true, fotolar:["assets/img/araclar/4020.jpg"], aciklama:"Hatasız, boyasız, tertemiz. Techno Plus paket: navigasyon, sunroof, elektrikli bagaj.", ilce:"Akyurt"},
    {id:"4004", kategori:"suv", marka:"Skoda", model:"Kamiq", paket:"1.0 TSI Elite", yil:2021, km:54000, yakit:"Benzin", vites:"Otomatik", renk:"Kırmızı", kasa:"SUV", motor:"1.0", guc:"110 hp", fiyat:1420000, durum:"vitrinde", one:true, fotolar:["assets/img/araclar/4004.jpg"], aciklama:"Hatasız, boyasız, tertemiz. Elite donanım, LED farlar, dijital gösterge.", ilce:"Akyurt"},
    {id:"4028", kategori:"ticari", marka:"Opel", model:"Combo", paket:"1.5 D Edition", yil:2024, km:20000, yakit:"Dizel", vites:"Otomatik", renk:"Beyaz", kasa:"Minivan", motor:"1.5", guc:"130 hp", fiyat:1320000, durum:"vitrinde", one:true, fotolar:["assets/img/araclar/4028.jpg"], aciklama:"20.000 km'de, en full paket, hatasız. Garantisi devam ediyor.", ilce:"Akyurt"},
    {id:"4000", kategori:"otomobil", marka:"Toyota", model:"Auris", paket:"1.6 Active Multidrive S", yil:2016, km:91000, yakit:"Benzin", vites:"Otomatik", renk:"Beyaz", kasa:"Hatchback", motor:"1.6", guc:"132 hp", fiyat:1320000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4000.jpg"], aciklama:"91.000 km'de, tertemiz. Bakımları zamanında yapılmış.", ilce:"Akyurt"},
    {id:"4024", kategori:"otomobil", marka:"Toyota", model:"Auris", paket:"1.6 Advance Skypack", yil:2015, km:141000, yakit:"Benzin", vites:"Otomatik", renk:"Beyaz", kasa:"Hatchback", motor:"1.6", guc:"132 hp", fiyat:1239000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4024.jpg"], aciklama:"132 hp otomatik vites, bakımlı. Skypack: cam tavan, geri görüş kamerası.", ilce:"Akyurt"},
    {id:"4029", kategori:"otomobil", marka:"Hyundai", model:"i20", paket:"1.4 MPI Elite", yil:2016, km:112000, yakit:"Benzin", vites:"Otomatik", renk:"Füme", kasa:"Hatchback", motor:"1.4", guc:"100 hp", fiyat:1120000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4029.jpg"], aciklama:"Cam tavan, otomatik vites. Bakımlı, masrafsız.", ilce:"Akyurt"},
    {id:"4001", kategori:"otomobil", marka:"Hyundai", model:"i30", paket:"1.6 CRDi Elite", yil:2012, km:196000, yakit:"Dizel", vites:"Otomatik", renk:"Beyaz", kasa:"Hatchback", motor:"1.6", guc:"128 hp", fiyat:1100000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4001.jpg"], aciklama:"Cam tavan, otomatik vites, bakımlı.", ilce:"Akyurt"},
    {id:"4032", kategori:"otomobil", marka:"Hyundai", model:"i20", paket:"1.4 MPI Elite Smart", yil:2018, km:68500, yakit:"Benzin", vites:"Otomatik", renk:"Kırmızı", kasa:"Hatchback", motor:"1.4", guc:"100 hp", fiyat:1099000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4032.jpg"], aciklama:"Makyajlı kasa, cam tavan, Elite Smart donanım.", ilce:"Akyurt"},
    {id:"4011", kategori:"otomobil", marka:"Hyundai", model:"i20", paket:"1.4 MPI Elite Smart", yil:2016, km:118000, yakit:"Benzin", vites:"Otomatik", renk:"Beyaz", kasa:"Hatchback", motor:"1.4", guc:"100 hp", fiyat:1090000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4011.jpg"], aciklama:"Cam tavanlı, en dolu paket.", ilce:"Akyurt"},
    {id:"4016", kategori:"otomobil", marka:"Hyundai", model:"i30", paket:"1.6 CRDi Elite", yil:2013, km:171000, yakit:"Dizel", vites:"Otomatik", renk:"Beyaz", kasa:"Hatchback", motor:"1.6", guc:"128 hp", fiyat:1075000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4016.jpg"], aciklama:"Cam tavanlı, otomatik vites, bakımlı.", ilce:"Akyurt"},
    {id:"4031", kategori:"otomobil", marka:"Toyota", model:"Corolla", paket:"1.6 Advance", yil:2014, km:186000, yakit:"Benzin & LPG", vites:"Manuel", renk:"Beyaz", kasa:"Sedan", motor:"1.6", guc:"132 hp", fiyat:1055000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4031.jpg"], aciklama:"LPG'li, bakımlı. Advance paket.", ilce:"Akyurt"},
    {id:"4030", kategori:"ticari", marka:"Volkswagen", model:"Caddy", paket:"2.0 TDI Trendline", yil:2016, km:198000, yakit:"Dizel", vites:"Otomatik", renk:"Siyah", kasa:"Panelvan", motor:"2.0", guc:"102 hp", fiyat:850000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4030.jpg"], aciklama:"Otomatik vites, bakımlı.", ilce:"Akyurt"},
    {id:"4027", kategori:"ticari", marka:"Volkswagen", model:"Transporter", paket:"2.0 TDI 5+1 Cityvan", yil:2013, km:265000, yakit:"Dizel", vites:"Manuel", renk:"Beyaz", kasa:"Minivan", motor:"2.0", guc:"102 hp", fiyat:850000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4027.jpg"], aciklama:"5+1 Cityvan, bakımlı, masrafsız.", ilce:"Akyurt"},
    {id:"4018", kategori:"otomobil", marka:"Renault", model:"Megane", paket:"1.5 dCi Privilege", yil:2012, km:214000, yakit:"Dizel", vites:"Manuel", renk:"Siyah", kasa:"Hatchback", motor:"1.5", guc:"110 hp", fiyat:625000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4018.jpg"], aciklama:"110 hp, bakımlı, masrafsız.", ilce:"Akyurt"},
    {id:"4007", kategori:"otomobil", marka:"Renault", model:"Laguna", paket:"2.0 dCi Privilege EDC", yil:2008, km:248000, yakit:"Dizel", vites:"Otomatik", renk:"Siyah", kasa:"Hatchback", motor:"2.0", guc:"150 hp", fiyat:599000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4007.jpg"], aciklama:"Otomatik vites EDC, cam tavan.", ilce:"Keçiören"},
    {id:"4026", kategori:"otomobil", marka:"Toyota", model:"Corolla", paket:"1.4 D-4D Terra", yil:2006, km:289000, yakit:"Dizel", vites:"Manuel", renk:"Gümüş Gri", kasa:"Sedan", motor:"1.4", guc:"90 hp", fiyat:550000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4026.jpg"], aciklama:"Bakımlı, tertemiz.", ilce:"Akyurt"},
    {id:"4022", kategori:"otomobil", marka:"Opel", model:"Astra", paket:"1.6 Enjoy Twinport", yil:2004, km:231000, yakit:"Benzin", vites:"Manuel", renk:"Lacivert", kasa:"Hatchback", motor:"1.6", guc:"105 hp", fiyat:485000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4022.jpg"], aciklama:"Hatasız, boyasız, tertemiz.", ilce:"Akyurt"},
    {id:"4023", kategori:"otomobil", marka:"Citroën", model:"C2", paket:"1.4 SX", yil:2005, km:212000, yakit:"Benzin", vites:"Manuel", renk:"Gri", kasa:"Hatchback", motor:"1.4", guc:"75 hp", fiyat:320000, durum:"vitrinde", one:false, fotolar:[], aciklama:"Port bagajlı, bakımlı, masrafsız.", ilce:"Akyurt"},
    {id:"4008", kategori:"motosiklet", marka:"Bajaj", model:"Pulsar F250", paket:"", yil:2023, km:6200, yakit:"Benzin", vites:"Manuel", renk:"Siyah", kasa:"Motosiklet", motor:"250 cc", guc:"24 hp", fiyat:195000, durum:"vitrinde", one:false, fotolar:["assets/img/araclar/4008.jpg"], aciklama:"Düşük kilometrede, temiz.", ilce:"Akyurt"}
  ]
};
