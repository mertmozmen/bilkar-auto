/* Bilkar Auto — yönetim paneli (DEMO: veriler bu tarayıcıda)
   Tüm tıklamalar data-is="ad" üzerinden tek dinleyiciden geçer; ekranlar yeniden çizilince dinleyici birikmez. */
(function () {
  var SIFRE = 'bilkar2026';
  var $ = function (s, kok) { return (kok || document).querySelector(s); };
  var $$ = function (s, kok) { return Array.prototype.slice.call((kok || document).querySelectorAll(s)); };
  var k = UI.kacis, para = function (n) { return new Intl.NumberFormat('tr-TR').format(Math.round(n || 0)) + ' ₺'; };
  var G = $('#gorunum'), GUN = 864e5;
  var IS = {}, DEGIS = {}, GONDER = {};
  var kirli = false, sonHash = '';
  var DURUM = [['vitrinde', 'Vitrinde'], ['rezerve', 'Rezerve'], ['satildi', 'Satıldı'], ['taslak', 'Taslak (gizli)']];
  var KATEGORI = [['otomobil', 'Otomobil'], ['suv', 'SUV & Arazi'], ['ticari', 'Hafif ticari'], ['motosiklet', 'Motosiklet']];
  var TDURUM = [['yeni', 'Yeni'], ['arandi', 'Arandı'], ['gorusuluyor', 'Görüşülüyor'], ['kapandi', 'Kapandı']];
  var AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

  function tost(m) { var t = $('#tost'); t.textContent = m; t.classList.add('goster'); clearTimeout(t._z); t._z = setTimeout(function () { t.classList.remove('goster'); }, 2600); }
  function dene(f) { try { return f(); } catch (e) { tost(/quota/i.test(e.name + e.message) ? 'Tarayıcı belleği dolu, kayıt yapılamadı' : 'Kaydedilemedi: ' + e.message); throw e; } }
  function tarih(ts) { return new Date(ts).toLocaleString('tr-TR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); }
  function gunYaz(s) { return s ? new Date(s + 'T00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'; }
  function bugun() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ad(liste, v) { var x = liste.find(function (o) { return o[0] === v; }); return x ? x[1] : v; }
  function secenek(liste, v) { return liste.map(function (o) { return '<option value="' + k(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + k(o[1]) + '</option>'; }).join(''); }
  function tamAd(a) { return UI.baslik(a) + (a.paket ? ' ' + a.paket : ''); }
  function masrafTop(a) { return (a.masraflar || []).reduce(function (t, m) { return t + (m.tutar || 0); }, 0); }
  function maliyet(a) { return (a.alisFiyat || 0) + masrafTop(a); }
  function kar(a) { return a.alisFiyat && a.satisFiyat ? a.satisFiyat - maliyet(a) : null; }
  function stokGun(a) { var b = a.alisTarih ? new Date(a.alisTarih + 'T00:00').getTime() : a.olusturma; if (!b) return null; var s = a.durum === 'satildi' && a.satisTarih ? new Date(a.satisTarih + 'T00:00').getTime() : Date.now(); return Math.max(0, Math.floor((s - b) / GUN)); }
  function eksikler(a) { var e = []; if (!(a.fotolar || []).length) e.push('fotoğraf'); if (!a.fiyat) e.push('fiyat'); if (a.km === '' || a.km === undefined) e.push('kilometre'); if (!UI.ekspertizVar(a) && !a.tramer && a.kategori !== 'motosiklet') e.push('ekspertiz'); return e; }
  function indir(adi, icerik, tur) { var u = URL.createObjectURL(new Blob([icerik], { type: tur })); var a = document.createElement('a'); a.href = u; a.download = adi; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); }
  function csv(adi, satirlar) { indir(adi, '\ufeff' + satirlar.map(function (r) { return r.map(function (h) { h = String(h === null || h === undefined ? '' : h); if (typeof h === 'string' && /^[=+\-@]/.test(h) && isNaN(h)) h = "'" + h; return '"' + h.replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n'), 'text/csv;charset=utf-8'); }
  function kopyala(m, mesaj) { navigator.clipboard.writeText(m).then(function () { tost(mesaj); }, function () { tost('Kopyalanamadı'); }); }

  /* ---- Giriş ---- */
  function oturum() { return sessionStorage.getItem('bilkar.oturum') === '1'; }
  function girisGoster() { $('#giris').hidden = false; $('#uygulama').hidden = true; }
  function uygGoster() { $('#giris').hidden = true; $('#uygulama').hidden = false; yonlendir(); }
  $('#giris-form').addEventListener('submit', function (e) { e.preventDefault(); if ($('#giris-sifre').value === SIFRE) { sessionStorage.setItem('bilkar.oturum', '1'); $('#giris-sifre').value = ''; $('#giris-hata').classList.remove('goster'); uygGoster(); } else $('#giris-hata').classList.add('goster'); });
  IS.cikis = function () { if (kirli && !confirm('Kaydedilmemiş değişiklikler var. Çıkılsın mı?')) return; kirli = false; pencereKapat(); sessionStorage.removeItem('bilkar.oturum'); G.innerHTML = ''; girisGoster(); };

  /* ---- Pencere (telefonda alttan açılır) ---- */
  var P = $('#pencere');
  function pencere(baslik, html) { P.innerHTML = '<div class="p-bas"><h2>' + baslik + '</h2><button type="button" class="p-kapat" data-is="kapat" aria-label="Kapat">' + UI.I.kapat + '</button></div>' + html; if (!P.open) P.showModal(); }
  function pencereKapat() { if (P.open) P.close(); }
  IS.kapat = pencereKapat;
  P.addEventListener('click', function (e) { if (e.target === P) pencereKapat(); });

  /* ---- Olaylar ---- */
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-is]'); if (!b || !IS[b.dataset.is] || b.disabled) return; if (b.tagName !== 'A' && b.type !== 'checkbox') e.preventDefault(); IS[b.dataset.is](b, e); });
  document.addEventListener('change', function (e) { var d = e.target.getAttribute('data-degis'); if (d && DEGIS[d]) DEGIS[d](e.target); });
  document.addEventListener('submit', function (e) { var f = e.target.getAttribute('data-gonder'); if (f && GONDER[f]) { e.preventDefault(); GONDER[f](e.target, new FormData(e.target)); } });
  G.addEventListener('input', function (e) { if (e.target.closest('[data-izle]')) kirli = true; });
  window.addEventListener('beforeunload', function (e) { if (kirli) e.preventDefault(); });

  /* ---- Yönlendirme ---- */
  function yonlendir() {
    if (!oturum()) return girisGoster();
    if (kirli && location.hash !== sonHash) { if (!confirm('Kaydedilmemiş değişiklikler var. Sayfadan çıkılsın mı?')) { history.replaceState(null, '', sonHash || '#ozet'); return; } kirli = false; }
    var ayni = location.hash === sonHash; sonHash = location.hash; pencereKapat();
    var h = (location.hash || '#ozet').slice(1).split('/'); var g = EKRAN[h[0]] ? h[0] : 'ozet';
    var aktif = g === 'arac' ? (h[1] === 'yeni' ? 'yeni' : 'araclar') : g;
    $$('[data-g]').forEach(function (a) { a.classList.toggle('aktif', a.getAttribute('data-g') === aktif); });
    $('#mbar-menu').classList.toggle('aktif', ['satislar', 'icerik', 'ayarlar'].indexOf(aktif) >= 0);
    rozet(); if (!ayni) window.scrollTo(0, 0);
    EKRAN[g](h[1] && decodeURIComponent(h[1]));
  }
  function rozet() { var n = Store.talepler().filter(function (t) { return t.durum === 'yeni'; }).length; $$('.say').forEach(function (s) { s.textContent = n; s.classList.toggle('var', n > 0); }); }
  window.addEventListener('hashchange', yonlendir);
  window.addEventListener('storage', function (e) { if (oturum() && !kirli && !P.open && /^bilkar\./.test(e.key || '')) yonlendir(); });
  IS.menu = function () { pencere('Menü', '<nav class="p-menu"><a href="#satislar">Satışlar</a><a href="#icerik">Site içeriği</a><a href="#ayarlar">Ayarlar ve yedek</a><a href="../index.html" target="_blank" rel="noopener">Siteyi aç ↗</a><button type="button" data-is="cikis">Çıkış yap</button></nav>'); };

  /* ---- Özet ---- */
  function ozet() {
    var l = Store.araclar(), t = Store.talepler(), by = bugun(), ay = by.slice(0, 7);
    var vit = l.filter(function (a) { return a.durum === 'vitrinde'; }), sat = l.filter(function (a) { return a.durum === 'satildi'; });
    var aySat = sat.filter(function (a) { return (a.satisTarih || '').slice(0, 7) === ay; });
    var acik = l.filter(function (a) { return a.durum !== 'satildi'; });
    var maxK = Math.max.apply(null, [1].concat(KATEGORI.map(function (c) { return acik.filter(function (a) { return a.kategori === c[0]; }).length; })));
    var eksik = acik.map(function (a) { return [a, eksikler(a)]; }).filter(function (x) { return x[1].length; });
    var bekleyen = acik.filter(function (a) { return stokGun(a) >= 60; }).sort(function (a, b) { return stokGun(b) - stokGun(a); });
    var ara = t.filter(function (x) { return x.durum !== 'kapandi' && x.hatirlat && x.hatirlat <= by; });
    var yeni = t.filter(function (x) { return x.durum === 'yeni'; });
    function kutu(b, s, href) { return '<a class="kutu" href="' + href + '"><b>' + b + '</b><span>' + s + '</span></a>'; }
    G.innerHTML = '<div class="baslik-satir"><h1>Özet</h1><div class="dugme-grup"><button class="btn btn-cerceve btn-k" data-is="talep-yeni">+ Talep ekle</button><a class="btn btn-ana btn-k" href="#arac/yeni">+ Yeni araç</a></div></div>' +
      '<div class="kutular">' + kutu(vit.length, 'Vitrinde', '#araclar') + kutu(l.filter(function (a) { return a.durum === 'rezerve'; }).length, 'Rezerve', '#araclar') + kutu(para(vit.reduce(function (s, a) { return s + (a.fiyat || 0); }, 0)), 'Vitrin toplam fiyatı', '#araclar') + kutu(aySat.length, 'Bu ay satılan', '#satislar') + kutu(yeni.length, 'Yeni talep', '#talepler') + '</div>' +
      '<div class="iki-sutun"><div>' +
      (ara.length ? '<div class="pano"><h2>Bugün aranacaklar</h2>' + ara.map(talepKart).join('') + '</div>' : '') +
      '<div class="pano"><div class="pano-bas"><h2>Son talepler</h2><a href="#talepler">Tümü</a></div>' + (t.slice(0, 4).map(talepKart).join('') || '<p class="soluk kucuk">Henüz talep yok. Telefonla gelenleri “Talep ekle” ile kaydedebilirsiniz.</p>') + '</div>' +
      '<div class="pano"><h2>Eksik bilgisi olan ilanlar <span class="soluk kucuk">' + eksik.length + '</span></h2>' + (eksik.slice(0, 6).map(function (x) { return '<a class="satir-link" href="#arac/' + encodeURIComponent(x[0].id) + '"><b>' + k(tamAd(x[0])) + '</b><span>' + x[1].join(', ') + ' eksik</span></a>'; }).join('') || '<p class="soluk kucuk">Tüm ilanlar eksiksiz.</p>') + (eksik.length > 6 ? '<button class="btn btn-cerceve btn-k" style="margin-top:12px" data-is="eksik-hepsi">' + eksik.length + ' ilanın tümünü listele</button>' : '') + '</div>' +
      '</div><div>' +
      '<div class="pano"><h2>Stok dağılımı</h2>' + KATEGORI.map(function (c) { var n = acik.filter(function (a) { return a.kategori === c[0]; }).length; return '<div class="cubuk"><span>' + k(c[1]) + '</span><i><em style="width:' + (n / maxK * 100) + '%"></em></i><b>' + n + '</b></div>'; }).join('') + '</div>' +
      '<div class="pano"><h2>60 günü geçen araçlar</h2>' + (bekleyen.slice(0, 6).map(function (a) { return '<a class="satir-link" href="#arac/' + encodeURIComponent(a.id) + '"><b>' + k(UI.baslik(a)) + '</b><span>' + stokGun(a) + ' gün</span></a>'; }).join('') || '<p class="soluk kucuk">Yok. Süre, araca girilen alış tarihinden hesaplanır.</p>') + '</div>' +
      '<div class="pano"><h2>Son işlemler</h2>' + (Store.hareketler().slice(0, 8).map(function (h) { return '<div class="hareket"><span>' + tarih(h.tarih) + '</span>' + k(h.metin) + '</div>'; }).join('') || '<p class="soluk kucuk">Panelde yaptığınız işlemler burada listelenir.</p>') + '</div>' +
      '</div></div>';
  }
  IS['eksik-hepsi'] = function () { F.ara = ''; F.durum = ''; F.kat = ''; F.eksik = true; location.hash = '#araclar'; };

  /* ---- Araç listesi ---- */
  var F = { ara: '', durum: '', kat: '', sira: 'elle', eksik: false }, secili = {};
  function suz() {
    var q = F.ara.toLocaleLowerCase('tr').trim();
    var l = Store.araclar().filter(function (a) {
      return (!F.durum || a.durum === F.durum) && (!F.kat || a.kategori === F.kat) && (!F.eksik || (a.durum !== 'satildi' && eksikler(a).length)) &&
        (!q || [a.marka, a.model, a.paket, a.yil, a.renk, a.plaka, a.id].join(' ').toLocaleLowerCase('tr').indexOf(q) >= 0);
    });
    var s = { 'fiyat-artan': function (a, b) { return (a.fiyat || 0) - (b.fiyat || 0); }, 'fiyat-azalan': function (a, b) { return (b.fiyat || 0) - (a.fiyat || 0); }, 'yil': function (a, b) { return (b.yil || 0) - (a.yil || 0); }, 'stok': function (a, b) { return (stokGun(b) || 0) - (stokGun(a) || 0); } }[F.sira];
    return s ? l.sort(s) : l;
  }
  function elleSira() { return F.sira === 'elle' && !F.ara && !F.durum && !F.kat && !F.eksik; }
  function aracSatir(a, i, l) {
    var kapak = (a.fotolar || [])[0], g = stokGun(a), e = a.durum === 'satildi' ? [] : eksikler(a), kr = elleSira();
    return '<div class="arac-satir" data-id="' + k(a.id) + '"><label class="sec"><input type="checkbox" data-degis="sec" aria-label="Seç"' + (secili[a.id] ? ' checked' : '') + '></label>' +
      '<a class="as-foto foto" href="#arac/' + encodeURIComponent(a.id) + '">' + (kapak ? '<img data-ref="' + k(UI.kucukRef(kapak)) + '" alt="">' : '<div class="yok">' + UI.I.fotoYok + '</div>') + '</a>' +
      '<div class="as-bilgi"><a href="#arac/' + encodeURIComponent(a.id) + '"><b>' + k(UI.baslik(a)) + '</b></a><span>' + [a.paket, UI.km(a.km), a.yakit, a.vites, a.plaka].filter(Boolean).map(k).join(' · ') + '</span><span class="as-not">' + (g !== null ? g + ' gündür stokta' : '') + (e.length ? '<em>' + e.join(', ') + ' eksik</em>' : '') + '</span></div>' +
      '<button class="as-fiyat" data-is="fiyat" title="Fiyatı değiştir">' + UI.fiyat(a.fiyat) + '</button>' +
      '<select data-degis="durum" aria-label="Durum" class="du-' + k(a.durum) + '">' + secenek(DURUM, a.durum) + '</select>' +
      '<div class="as-islem">' + (kr ? '<button data-is="yukari" aria-label="Yukarı taşı"' + (i === 0 ? ' disabled' : '') + '>↑</button><button data-is="asagi" aria-label="Aşağı taşı"' + (i === l.length - 1 ? ' disabled' : '') + '>↓</button>' : '') + '<button data-is="one" class="yildiz' + (a.one ? ' acik' : '') + '" aria-label="Öne çıkar" aria-pressed="' + !!a.one + '" title="Ana sayfada öne çıkar">★</button><button data-is="arac-menu" aria-label="Diğer işlemler">•••</button></div></div>';
  }
  function listeCiz() {
    var l = suz(), L = $('#p-liste'); if (!L) return;
    L.innerHTML = l.map(aracSatir).join('') || '<div class="bos" style="margin:18px">Bu ölçütlere uyan araç yok.</div>'; UI.fotolariCoz(L);
    $('#p-sayi').textContent = l.length + ' araç'; topluCiz();
  }
  function topluCiz() {
    var v = Store.araclar().map(function (a) { return a.id; }); Object.keys(secili).forEach(function (id) { if (v.indexOf(id) < 0) delete secili[id]; });
    var n = Object.keys(secili).length, T = $('#toplu'); T.hidden = !n; if (n) $('#toplu-say').textContent = n + ' araç seçili';
  }
  function araclar() {
    G.innerHTML = '<div class="baslik-satir"><h1>Araçlar <span class="soluk baslik-say" id="p-sayi"></span></h1><div class="dugme-grup"><button class="btn btn-cerceve btn-k" data-is="arac-csv">Excel için indir</button><a class="btn btn-ana btn-k" href="#arac/yeni">+ Yeni araç</a></div></div>' +
      '<div class="suzgec"><input type="search" id="p-ara" placeholder="Marka, model, plaka, ilan no…" value="' + k(F.ara) + '"><select data-degis="f-durum" aria-label="Durum">' + secenek([['', 'Tüm durumlar']].concat(DURUM), F.durum) + '</select><select data-degis="f-kat" aria-label="Kategori">' + secenek([['', 'Tüm kategoriler']].concat(KATEGORI), F.kat) + '</select><select data-degis="f-sira" aria-label="Sıralama">' + secenek([['elle', 'Sitedeki sıra'], ['fiyat-artan', 'Fiyat: artan'], ['fiyat-azalan', 'Fiyat: azalan'], ['yil', 'Yıl: yeniden eskiye'], ['stok', 'Stok süresi: uzun']], F.sira) + '</select><label class="anahtar"><input type="checkbox" data-degis="f-eksik"' + (F.eksik ? ' checked' : '') + '> Eksik bilgili</label></div>' +
      '<div class="toplu" id="toplu" hidden><b id="toplu-say"></b><select data-degis="t-durum" aria-label="Seçilenlerin durumunu değiştir"><option value="">Durumu değiştir…</option>' + secenek(DURUM.filter(function (d) { return d[0] !== 'satildi'; })) + '</select><button class="btn btn-cerceve btn-k" data-is="t-fiyat">Fiyatı % değiştir</button><button class="btn btn-cerceve btn-k tehlike" data-is="t-sil">Sil</button><button class="btn btn-cerceve btn-k" data-is="t-birak">Seçimi bırak</button></div>' +
      '<div class="pano dolgusuz" id="p-liste"></div>';
    listeCiz(); $('#p-ara').addEventListener('input', function () { F.ara = this.value; listeCiz(); });
  }
  DEGIS['f-durum'] = function (e) { F.durum = e.value; listeCiz(); }; DEGIS['f-kat'] = function (e) { F.kat = e.value; listeCiz(); }; DEGIS['f-sira'] = function (e) { F.sira = e.value; listeCiz(); }; DEGIS['f-eksik'] = function (e) { F.eksik = e.checked; listeCiz(); };
  function satirArac(el) { return Store.arac(el.closest('[data-id]').dataset.id); }
  function kaydet(a, m) { dene(function () { Store.aracKaydet(a); Store.hareketEkle(tamAd(a) + ': ' + m); }); }
  DEGIS.sec = function (e) { var id = e.closest('[data-id]').dataset.id; if (e.checked) secili[id] = 1; else delete secili[id]; topluCiz(); };
  DEGIS.durum = function (e) { var a = satirArac(e); if (e.value === 'satildi') { e.value = a.durum; return satisPenceresi(a); } a.durum = e.value; kaydet(a, 'durum “' + ad(DURUM, a.durum) + '”'); tost('Durum güncellendi'); listeCiz(); };
  IS.one = function (b) { var a = satirArac(b); a.one = !a.one; kaydet(a, a.one ? 'öne çıkarıldı' : 'öne çıkanlardan alındı'); tost(a.one ? 'Ana sayfada öne çıkacak' : 'Öne çıkanlardan alındı'); listeCiz(); };
  function tasi(b, y) { var id = b.closest('[data-id]').dataset.id, ids = Store.araclar().map(function (x) { return x.id; }), i = ids.indexOf(id), j = i + y; if (j < 0 || j >= ids.length) return; ids.splice(j, 0, ids.splice(i, 1)[0]); Store.aracSirala(ids); listeCiz(); }
  IS.yukari = function (b) { tasi(b, -1); }; IS.asagi = function (b) { tasi(b, 1); };
  IS.fiyat = function (b) { var a = satirArac(b); pencere('Fiyatı değiştir', '<form data-gonder="fiyat" data-id="' + k(a.id) + '"><p class="soluk kucuk">' + k(tamAd(a)) + ' · şu an ' + UI.fiyat(a.fiyat) + '</p><label class="alan">Yeni fiyat (₺)<input name="fiyat" inputmode="numeric" data-sayi value="' + UI.sayiBicim(a.fiyat) + '" autofocus></label><div class="satir-dugme"><button class="btn btn-ana" type="submit">Kaydet</button></div></form>'); };
  GONDER.fiyat = function (f, d) { var a = Store.arac(f.dataset.id), e = a.fiyat; a.fiyat = UI.sayiAl(d.get('fiyat')); kaydet(a, 'fiyat ' + UI.fiyat(e) + ' → ' + UI.fiyat(a.fiyat)); tost('Fiyat güncellendi'); pencereKapat(); yonlendir(); };
  IS['arac-menu'] = function (b) {
    var a = satirArac(b);
    pencere(k(UI.baslik(a)), '<nav class="p-menu" data-id="' + k(a.id) + '"><a href="#arac/' + encodeURIComponent(a.id) + '">Düzenle</a>' + (a.durum !== 'taslak' ? '<a href="../arac.html?id=' + encodeURIComponent(a.id) + '" target="_blank" rel="noopener">Sitede gör ↗</a>' : '') + (a.durum !== 'satildi' ? '<button data-is="sat">Satıldı olarak işaretle</button>' : '<button data-is="sat">Satış bilgilerini düzenle</button>') + '<button data-is="metin">İlan metnini kopyala</button><button data-is="etiket">Vitrin etiketi yazdır</button><button data-is="cogalt">Kopyasını oluştur</button><button class="tehlike" data-is="arac-sil">Aracı sil</button></nav>');
  };
  function aracSil(a) { (a.fotolar || []).forEach(function (r) { if (!Store.araclar().some(function (x) { return x.id !== a.id && (x.fotolar || []).indexOf(r) >= 0; })) Store.fotoSil(r); }); Store.aracSil(a.id); Store.hareketEkle(tamAd(a) + ': silindi'); }
  IS['arac-sil'] = function (b) { var a = satirArac(b); if (!confirm(tamAd(a) + ' silinsin mi? Bu işlem geri alınamaz.')) return; aracSil(a); kirli = false; tost('Araç silindi'); pencereKapat(); if (location.hash === '#araclar') araclar(); else location.hash = '#araclar'; };
  IS.cogalt = function (b) { var a = satirArac(b); a.id = ''; a.durum = 'taslak'; a.one = false; ['plaka', 'sasi', 'alisFiyat', 'alisTarih', 'masraflar', 'satisFiyat', 'satisTarih', 'alici', 'aliciTel', 'icNot', 'eks', 'tramer'].forEach(function (x) { delete a[x]; }); kaydet(a, 'kopyası taslak olarak oluşturuldu'); tost('Kopya taslak olarak eklendi'); location.hash = '#arac/' + encodeURIComponent(a.id); };
  IS.metin = function (b) { var a = satirArac(b), A = Store.ayarlar(); kopyala([tamAd(a), [UI.km(a.km), a.yakit, a.vites, a.renk].filter(Boolean).join(' · '), 'Fiyat: ' + UI.fiyat(a.fiyat), a.tramer ? 'Hasar kaydı: ' + a.tramer : '', '', a.aciklama, (a.donanim || []).length ? '\nDonanım: ' + a.donanim.join(', ') : '', '', A.firma + ' · ' + A.tel1, A.adres + ', ' + A.adres2].filter(function (x) { return x !== undefined; }).join('\n').replace(/\n{3,}/g, '\n\n').trim(), 'İlan metni kopyalandı'); };
  IS.etiket = function (b) {
    var a = satirArac(b), A = Store.ayarlar(); pencereKapat();
    $('#yazdir').innerHTML = '<div class="et-bas"><span class="ad">BİLKAR</span><span>' + k(A.slogan) + '</span></div><h1>' + k(UI.baslik(a)) + '</h1><p class="et-paket">' + k(a.paket) + '</p><table>' + [['Kilometre', UI.km(a.km)], ['Yakıt', a.yakit], ['Vites', a.vites], ['Motor', [a.motor, a.guc].filter(Boolean).join(' · ')], ['Renk', a.renk], ['Hasar kaydı', a.tramer]].filter(function (x) { return x[1]; }).map(function (x) { return '<tr><th>' + x[0] + '</th><td>' + k(x[1]) + '</td></tr>'; }).join('') + '</table><div class="et-fiyat">' + UI.fiyat(a.fiyat) + '</div><div class="et-alt">' + k(A.tel1) + ' · İlan No ' + k(a.id) + '</div>';
    setTimeout(function () { window.print(); }, 60);
  };
  IS['arac-csv'] = function () { csv('bilkar-araclar-' + bugun() + '.csv', [['İlan No', 'Durum', 'Kategori', 'Marka', 'Model', 'Paket', 'Yıl', 'Km', 'Yakıt', 'Vites', 'Renk', 'Plaka', 'Fiyat', 'Alış fiyatı', 'Masraf', 'Alış tarihi', 'Stok günü']].concat(suz().map(function (a) { return [a.id, ad(DURUM, a.durum), ad(KATEGORI, a.kategori), a.marka, a.model, a.paket, a.yil, a.km, a.yakit, a.vites, a.renk, a.plaka, a.fiyat, a.alisFiyat, masrafTop(a) || '', a.alisTarih, stokGun(a)]; }))); tost('Dosya indirildi'); };
  function seciliAraclar() { return Store.araclar().filter(function (a) { return secili[a.id]; }); }
  DEGIS['t-durum'] = function (e) { if (!e.value) return; var l = seciliAraclar(); l.forEach(function (a) { a.durum = e.value; dene(function () { Store.aracKaydet(a); }); }); Store.hareketEkle(l.length + ' aracın durumu “' + ad(DURUM, e.value) + '” yapıldı'); e.value = ''; secili = {}; tost(l.length + ' araç güncellendi'); listeCiz(); };
  IS['t-fiyat'] = function () { pencere('Seçilen araçların fiyatını değiştir', '<form data-gonder="t-fiyat"><p class="soluk kucuk">Örnek: indirim için -3, artış için 5. Sonuç 1.000 ₺\'ye yuvarlanır.</p><label class="alan">Değişim (%)<input name="oran" type="text" inputmode="text" required autofocus></label><div class="satir-dugme"><button class="btn btn-ana" type="submit">Uygula</button></div></form>'); };
  GONDER['t-fiyat'] = function (f, d) { var o = parseFloat(String(d.get('oran')).replace('%', '').replace(',', '.')); if (!o || o <= -90 || o > 200) return tost('Geçerli bir oran girin'); var l = seciliAraclar().filter(function (a) { return a.fiyat; }); l.forEach(function (a) { a.fiyat = Math.round(a.fiyat * (1 + o / 100) / 1000) * 1000; dene(function () { Store.aracKaydet(a); }); }); Store.hareketEkle(l.length + ' aracın fiyatı %' + o + ' değiştirildi'); secili = {}; pencereKapat(); tost(l.length + ' aracın fiyatı güncellendi'); listeCiz(); };
  IS['t-sil'] = function () { var l = seciliAraclar(); if (!confirm(l.length + ' araç silinsin mi? Bu işlem geri alınamaz.')) return; l.forEach(aracSil); secili = {}; tost(l.length + ' araç silindi'); listeCiz(); };
  IS['t-birak'] = function () { secili = {}; listeCiz(); };

  /* ---- Satış ---- */
  function satisPenceresi(a) {
    pencere('Satış bilgileri', '<form data-gonder="satis" data-id="' + k(a.id) + '"><p class="soluk kucuk">' + k(tamAd(a)) + ' · ilan fiyatı ' + UI.fiyat(a.fiyat) + '</p><div class="form-izgara iki"><label class="alan">Satış fiyatı (₺)<input name="satisFiyat" inputmode="numeric" data-sayi value="' + UI.sayiBicim(a.satisFiyat || a.fiyat) + '"></label><label class="alan">Satış tarihi<input name="satisTarih" type="date" required value="' + k(a.satisTarih || bugun()) + '"></label><label class="alan">Alıcı adı<input name="alici" value="' + k(a.alici) + '"></label><label class="alan">Alıcı telefonu<input name="aliciTel" type="tel" value="' + k(a.aliciTel) + '"></label></div><p class="soluk kucuk" style="margin-top:12px">Bu bilgiler sitede gösterilmez.</p><div class="satir-dugme"><button class="btn btn-ana" type="submit">Satıldı olarak kaydet</button></div></form>');
  }
  IS.sat = function (b) { satisPenceresi(satirArac(b)); };
  GONDER.satis = function (f, d) { var a = Store.arac(f.dataset.id); a.durum = 'satildi'; a.one = false; a.satisFiyat = UI.sayiAl(d.get('satisFiyat')); a.satisTarih = d.get('satisTarih'); a.alici = d.get('alici').trim(); a.aliciTel = d.get('aliciTel').trim(); kaydet(a, 'satıldı' + (a.satisFiyat ? ' (' + para(a.satisFiyat) + ')' : '')); kirli = false; pencereKapat(); tost('Satış kaydedildi'); yonlendir(); };
  var satYil = '';
  function satislar() {
    var h = Store.araclar().filter(function (a) { return a.durum === 'satildi'; });
    var yillar = {}; yillar[bugun().slice(0, 4)] = 1; h.forEach(function (a) { if (a.satisTarih) yillar[a.satisTarih.slice(0, 4)] = 1; }); yillar = Object.keys(yillar).sort().reverse(); if (yillar.indexOf(satYil) < 0) satYil = yillar[0];
    var l = h.filter(function (a) { return (a.satisTarih || '').slice(0, 4) === satYil; }).sort(function (a, b) { return b.satisTarih.localeCompare(a.satisTarih); }), tarihsiz = h.filter(function (a) { return !a.satisTarih; });
    var karli = l.filter(function (a) { return kar(a) !== null; }), ciro = l.reduce(function (t, a) { return t + (a.satisFiyat || 0); }, 0), tk = karli.reduce(function (t, a) { return t + kar(a); }, 0);
    var sureli = l.filter(function (a) { return stokGun(a) !== null; });
    var aylik = AYLAR.map(function (_, i) { return l.filter(function (a) { return +a.satisTarih.slice(5, 7) === i + 1; }).length; }), mx = Math.max.apply(null, [1].concat(aylik));
    function satir(a) { var kr = kar(a); return '<div class="satis-satir" data-id="' + k(a.id) + '"><div><a href="#arac/' + encodeURIComponent(a.id) + '"><b>' + k(tamAd(a)) + '</b></a><span>' + gunYaz(a.satisTarih) + (a.alici ? ' · ' + k(a.alici) : '') + '</span></div><div class="ss-para"><b>' + (a.satisFiyat ? para(a.satisFiyat) : '—') + '</b><span' + (kr !== null ? ' class="' + (kr < 0 ? 'eksi' : 'arti') + '"' : '') + '>' + (kr === null ? 'alış fiyatı girilmedi' : (kr < 0 ? 'Zarar ' : 'Kâr ') + para(Math.abs(kr))) + '</span></div><button class="btn btn-cerceve btn-k" data-is="sat">Düzenle</button></div>'; }
    G.innerHTML = '<div class="baslik-satir"><h1>Satışlar</h1><div class="dugme-grup"><select data-degis="sat-yil" aria-label="Yıl">' + secenek(yillar.map(function (y) { return [y, y]; }), satYil) + '</select><button class="btn btn-cerceve btn-k" data-is="satis-csv">Excel için indir</button></div></div>' +
      '<div class="kutular"><div class="kutu"><b>' + l.length + '</b><span>Satılan araç</span></div><div class="kutu"><b>' + para(ciro) + '</b><span>Toplam satış</span></div><div class="kutu"><b>' + (karli.length ? para(tk) : '—') + '</b><span>Kâr' + (karli.length < l.length ? ' (' + karli.length + '/' + l.length + ' araçta hesaplandı)' : '') + '</span></div><div class="kutu"><b>' + (sureli.length ? Math.round(sureli.reduce(function (t, a) { return t + stokGun(a); }, 0) / sureli.length) + ' gün' : '—') + '</b><span>Ortalama satış süresi</span></div></div>' +
      '<div class="pano"><h2>Aylara göre satış adedi</h2><div class="aylar">' + aylik.map(function (n, i) { return '<div><b>' + (n || '') + '</b><i style="height:' + (n / mx * 100) + '%"></i><span>' + AYLAR[i] + '</span></div>'; }).join('') + '</div></div>' +
      '<div class="pano"><h2>Satılan araçlar</h2>' + (l.map(satir).join('') || '<p class="soluk kucuk">' + satYil + ' yılında kayıtlı satış yok. Araç listesinde durumu “Satıldı” yaptığınızda satış bilgisi sorulur.</p>') + '</div>' + (tarihsiz.length ? '<div class="pano"><h2>Satış tarihi girilmemiş</h2>' + tarihsiz.map(satir).join('') + '</div>' : '');
  }
  DEGIS['sat-yil'] = function (e) { satYil = e.value; satislar(); };
  IS['satis-csv'] = function () { csv('bilkar-satislar-' + satYil + '.csv', [['Satış tarihi', 'Araç', 'Plaka', 'Satış fiyatı', 'Alış fiyatı', 'Masraf', 'Kâr', 'Alıcı', 'Alıcı telefonu']].concat(Store.araclar().filter(function (a) { return a.durum === 'satildi' && (a.satisTarih || '').slice(0, 4) === satYil; }).map(function (a) { return [a.satisTarih, tamAd(a), a.plaka, a.satisFiyat, a.alisFiyat, masrafTop(a) || '', kar(a), a.alici, a.aliciTel]; }))); tost('Dosya indirildi'); };

  /* ---- Araç formu ---- */
  function kucult(file, maxPx) {
    return new Promise(function (res, rej) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () { var s = Math.min(1, maxPx / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); c.toBlob(function (b) { b ? res(b) : rej(new Error('Görsel işlenemedi')); }, 'image/jpeg', 0.84); };
      img.onerror = function () { URL.revokeObjectURL(url); rej(new Error(file.name + ' okunamadı')); }; img.src = url;
    });
  }
  var D = null; /* düzenlenen araç: {a, yeni, fotolar, silinecek, eks, masraflar} */
  function aracForm(id) {
    var yeni = !id || id === 'yeni';
    var a = yeni ? { id: '', kategori: 'otomobil', marka: '', model: '', paket: '', yil: new Date().getFullYear(), km: '', yakit: 'Benzin', vites: 'Otomatik', renk: '', kasa: '', motor: '', guc: '', fiyat: '', durum: 'vitrinde', one: false, fotolar: [], aciklama: '', ilce: 'Akyurt', alisTarih: bugun() } : Store.arac(id);
    if (!a) { G.innerHTML = '<div class="bos">Araç bulunamadı.<br><a class="btn btn-cerceve" style="margin-top:14px" href="#araclar">Listeye dön</a></div>'; return; }
    D = { a: a, yeni: yeni, fotolar: (a.fotolar || []).slice(), silinecek: [], eklenen: [], eks: Object.assign({}, a.eks), masraflar: (a.masraflar || []).map(function (m) { return Object.assign({}, m); }) };
    function alan(et, n, tip, ek, liste) { var s = tip === 'sayi'; return '<label class="alan' + (ek ? ' ' + ek : '') + '">' + et + '<input name="' + n + '"' + (s ? ' inputmode="numeric" data-sayi' : ' type="' + (tip || 'text') + '"') + (liste ? ' list="' + liste + '"' : '') + ' value="' + k(s ? (a[n] === 0 ? '0' : UI.sayiBicim(a[n])) : a[n]) + '"></label>'; }
    function sec(et, n, l) { if (a[n] && !l.some(function (o) { return o[0] === a[n]; })) l = l.concat([[a[n], a[n]]]); return '<label class="alan">' + et + '<select name="' + n + '">' + secenek(l, a[n]) + '</select></label>'; }
    function es(l) { return l.map(function (x) { return [x, x]; }); }
    var markalar = {}; Store.araclar().forEach(function (x) { markalar[x.marka] = 1; }); ['Audi', 'BMW', 'Citroën', 'Dacia', 'Fiat', 'Ford', 'Honda', 'Hyundai', 'Kia', 'Mercedes-Benz', 'Nissan', 'Opel', 'Peugeot', 'Renault', 'Seat', 'Skoda', 'Toyota', 'Volkswagen', 'Volvo'].forEach(function (x) { markalar[x] = 1; });
    var bolum = [['b-bilgi', 'Bilgiler'], ['b-foto', 'Fotoğraflar'], ['b-donanim', 'Donanım'], ['b-eks', 'Ekspertiz'], ['b-ic', 'Alış ve masraf']];
    G.innerHTML = '<div class="baslik-satir"><h1>' + (yeni ? 'Yeni araç' : k(UI.baslik(a))) + '</h1><div class="dugme-grup">' + (yeni ? '' : '<span data-id="' + k(a.id) + '"><button class="btn btn-cerceve btn-k" data-is="arac-menu">Diğer işlemler</button></span>') + '<a class="btn btn-cerceve btn-k" href="#araclar">← Listeye dön</a></div></div>' +
      '<div class="sekmeler">' + bolum.map(function (b) { return '<button type="button" data-is="git" data-h="' + b[0] + '">' + b[1] + '</button>'; }).join('') + '</div>' +
      '<form id="arac-form" data-gonder="arac" data-izle novalidate><datalist id="markalar">' + Object.keys(markalar).sort().map(function (m) { return '<option value="' + k(m) + '">'; }).join('') + '</datalist>' +
      '<div class="pano" id="b-bilgi"><h2>Araç bilgileri</h2><div class="form-izgara">' + alan('Marka *', 'marka', '', '', 'markalar') + alan('Model *', 'model') + alan('Paket / donanım', 'paket') + '<label class="alan">Yıl<input name="yil" inputmode="numeric" maxlength="4" value="' + k(a.yil) + '"></label>' + alan('Kilometre', 'km', 'sayi') + alan('İlan fiyatı (₺)', 'fiyat', 'sayi') +
      sec('Kategori', 'kategori', KATEGORI) + sec('Yakıt', 'yakit', es(['Benzin', 'Dizel', 'Benzin & LPG', 'Hibrit', 'Elektrik'])) + sec('Vites', 'vites', es(['Otomatik', 'Manuel', 'Yarı otomatik'])) + alan('Renk', 'renk') + alan('Kasa tipi', 'kasa') + alan('Motor hacmi', 'motor') + alan('Güç', 'guc') + alan('Bulunduğu ilçe', 'ilce') +
      (a.durum === 'satildi' ? '<div class="alan">Durum<div class="sabit">Satıldı · ' + gunYaz(a.satisTarih) + '</div></div>' : sec('Durum', 'durum', DURUM.filter(function (d) { return d[0] !== 'satildi'; }))) +
      '<label class="alan tam">Açıklama<textarea name="aciklama">' + k(a.aciklama) + '</textarea></label><label class="anahtar tam"><input type="checkbox" name="one"' + (a.one ? ' checked' : '') + '> Ana sayfada öne çıkar</label></div></div>' +
      '<div class="pano" id="b-foto"><h2>Fotoğraflar</h2><label class="yukle">Fotoğraf seçin ya da buraya sürükleyin<br><span class="kucuk">İlk fotoğraf kapak olur. Büyük dosyalar otomatik küçültülür.</span><input type="file" id="foto-sec" accept="image/*" multiple></label><div class="fotolar" id="foto-liste"></div></div>' +
      '<div class="pano" id="b-donanim"><h2>Donanım</h2>' + UI.DONANIM.map(function (g) { return '<h3 class="alt-bas">' + g[0] + '</h3><div class="secmeler">' + g[1].map(function (d) { return '<label><input type="checkbox" name="donanim" value="' + k(d) + '"' + ((a.donanim || []).indexOf(d) >= 0 ? ' checked' : '') + '>' + k(d) + '</label>'; }).join('') + '</div>'; }).join('') + '</div>' +
      '<div class="pano" id="b-eks"><div class="pano-bas"><h2>Boya ve değişen</h2><button type="button" class="btn btn-cerceve btn-k" data-is="eks-orijinal">Tümü orijinal</button></div><p class="soluk kucuk">Parçaya dokundukça durum değişir. Doldurursanız ilan sayfasında gösterilir.</p><div id="eks-sema"></div><div style="margin-top:16px">' + alan('Hasar kaydı (tramer)', 'tramer') + '</div></div>' +
      '<div class="pano" id="b-ic"><h2>Alış ve masraf</h2><p class="soluk kucuk" style="margin-bottom:14px">Bu bölüm sitede gösterilmez.</p><div class="form-izgara">' + alan('Alış fiyatı (₺)', 'alisFiyat', 'sayi') + alan('Alış tarihi', 'alisTarih', 'date') + alan('Plaka', 'plaka') + alan('Şasi no', 'sasi') + '<label class="alan tam">İç not<textarea name="icNot">' + k(a.icNot) + '</textarea></label></div><h3 class="alt-bas">Masraflar</h3><div id="masraflar"></div><button type="button" class="btn btn-cerceve btn-k" data-is="masraf-ekle">+ Masraf ekle</button><div class="hesap" id="hesap"></div></div>' +
      '<div class="kaydet-bar"><a class="btn btn-cerceve" href="#araclar">Vazgeç</a><button class="btn btn-ana" type="submit">Kaydet</button></div></form>';
    fotolariCiz(); semaCiz(); masrafCiz();
    $('#foto-sec').addEventListener('change', function () { dosyalar(this.files); this.value = ''; });
    var y = $('.yukle'); y.addEventListener('dragover', function (e) { e.preventDefault(); y.classList.add('ustunde'); }); y.addEventListener('dragleave', function () { y.classList.remove('ustunde'); }); y.addEventListener('drop', function (e) { e.preventDefault(); y.classList.remove('ustunde'); dosyalar(e.dataTransfer.files); });
    $('#b-ic').addEventListener('input', hesapCiz); $('[name=fiyat]').addEventListener('input', hesapCiz);
  }
  IS.git = function (b) { $('#' + b.dataset.h).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  function fotolariCiz() { var L = $('#foto-liste'); L.innerHTML = D.fotolar.map(function (f, i) { return '<div class="f" data-i="' + i + '">' + (i === 0 ? '<span class="etiket">KAPAK</span>' : '') + '<div class="foto"><img data-ref="' + k(UI.kucukRef(f)) + '" alt=""></div><div class="araclar"><button type="button" data-is="f-sol" aria-label="Sola al"' + (i === 0 ? ' disabled' : '') + '>←</button><button type="button" data-is="f-kapak" aria-label="Kapak yap"' + (i === 0 ? ' disabled' : '') + '>★</button><button type="button" data-is="f-sag" aria-label="Sağa al"' + (i === D.fotolar.length - 1 ? ' disabled' : '') + '>→</button><button type="button" data-is="f-sil" aria-label="Kaldır" class="tehlike">✕</button></div></div>'; }).join('') || '<p class="soluk kucuk" style="grid-column:1/-1">Henüz fotoğraf yok.</p>'; UI.fotolariCoz(L); }
  function fi(b, f) { var i = +b.closest('.f').dataset.i; f(i); kirli = true; fotolariCiz(); }
  IS['f-sol'] = function (b) { fi(b, function (i) { D.fotolar.splice(i - 1, 0, D.fotolar.splice(i, 1)[0]); }); }; IS['f-sag'] = function (b) { fi(b, function (i) { D.fotolar.splice(i + 1, 0, D.fotolar.splice(i, 1)[0]); }); };
  IS['f-kapak'] = function (b) { fi(b, function (i) { D.fotolar.unshift(D.fotolar.splice(i, 1)[0]); }); }; IS['f-sil'] = function (b) { fi(b, function (i) { D.silinecek.push(D.fotolar.splice(i, 1)[0]); }); };
  function dosyalar(fs) {
    var liste = Array.prototype.filter.call(fs, function (f) { return /^image\//.test(f.type); }), d = D, hata = 0; if (!liste.length) return;
    tost(liste.length + ' fotoğraf işleniyor…');
    liste.reduce(function (p, f) { return p.then(function () { return kucult(f, 1600).then(Store.fotoKaydet).then(function (key) { d.fotolar.push(key); kirli = true; if (D === d && $('#foto-liste')) fotolariCiz(); }).catch(function () { hata++; }); }); }, Promise.resolve()).then(function () { tost(hata ? hata + ' fotoğraf okunamadı, diğerleri eklendi' : 'Fotoğraflar eklendi. Kaydetmeyi unutmayın.'); });
  }
  function semaCiz() { $('#eks-sema').innerHTML = UI.ekspertizSema(D.eks, true); }
  IS.parca = function (b) { var s = UI.PARCA_DURUM.map(function (x) { return x[0]; }), p = b.dataset.p; D.eks[p] = s[(s.indexOf(D.eks[p] || '') + 1) % s.length]; kirli = true; semaCiz(); $('[data-p="' + p + '"]').focus({ preventScroll: true }); };
  IS['eks-orijinal'] = function () { UI.PARCALAR.forEach(function (p) { D.eks[p[0]] = 'orijinal'; }); kirli = true; semaCiz(); };
  function masrafOku() { D.masraflar = $$('.masraf').map(function (m) { return { ad: $('[data-m=ad]', m).value.trim(), tutar: UI.sayiAl($('[data-m=tutar]', m).value) }; }); }
  function masrafCiz() { $('#masraflar').innerHTML = D.masraflar.map(function (m, i) { return '<div class="masraf" data-i="' + i + '"><input data-m="ad" aria-label="Masraf adı" placeholder="Örn. boya, bakım, lastik" value="' + k(m.ad) + '"><input data-m="tutar" aria-label="Tutar" inputmode="numeric" data-sayi placeholder="Tutar" value="' + UI.sayiBicim(m.tutar) + '"><button type="button" class="tehlike" data-is="masraf-sil" aria-label="Masrafı sil">✕</button></div>'; }).join(''); hesapCiz(); }
  IS['masraf-ekle'] = function () { masrafOku(); D.masraflar.push({ ad: '', tutar: 0 }); masrafCiz(); $$('.masraf input[data-m=ad]').pop().focus(); }; IS['masraf-sil'] = function (b) { masrafOku(); D.masraflar.splice(+b.closest('.masraf').dataset.i, 1); kirli = true; masrafCiz(); };
  function hesapCiz() { var al = UI.sayiAl($('[name=alisFiyat]').value), m = $$('[data-m=tutar]').reduce(function (t, x) { return t + UI.sayiAl(x.value); }, 0), f = UI.sayiAl($('[name=fiyat]').value); $('#hesap').innerHTML = al ? 'Toplam maliyet <b>' + para(al + m) + '</b>' + (f ? ' · ilan fiyatından satılırsa ' + (f - al - m < 0 ? 'zarar' : 'kâr') + ' <b>' + para(Math.abs(f - al - m)) + '</b>' : '') : (m ? 'Masraf toplamı <b>' + para(m) + '</b>' : ''); }
  GONDER.arac = function (form, fd) {
    var a = D.yeni ? D.a : Object.assign({}, D.a);
    ['marka', 'model', 'paket', 'kategori', 'yakit', 'vites', 'renk', 'kasa', 'motor', 'guc', 'ilce', 'aciklama', 'tramer', 'plaka', 'sasi', 'alisTarih', 'icNot'].forEach(function (f) { a[f] = String(fd.get(f) || '').trim(); });
    if (!a.marka || !a.model) { var bos = $('[name=' + (a.marka ? 'model' : 'marka') + ']'); bos.focus(); return tost('Marka ve model zorunlu'); }
    var yil = +fd.get('yil'); if (fd.get('yil') && !(yil >= 1950 && yil <= new Date().getFullYear() + 1)) { $('[name=yil]').focus(); return tost('Model yılını kontrol edin'); }
    a.yil = yil || ''; a.km = String(fd.get('km')).trim() === '' ? '' : UI.sayiAl(fd.get('km')); a.fiyat = UI.sayiAl(fd.get('fiyat')); a.alisFiyat = UI.sayiAl(fd.get('alisFiyat')); if (fd.get('durum')) a.durum = fd.get('durum');
    masrafOku(); a.masraflar = D.masraflar.filter(function (m) { return m.ad || m.tutar; }); a.one = !!fd.get('one'); a.donanim = fd.getAll('donanim'); a.eks = D.eks; a.fotolar = D.fotolar;
    kaydet(a, D.yeni ? 'eklendi' : 'güncellendi'); D.silinecek.forEach(function (r) { if (!Store.araclar().some(function (x) { return (x.fotolar || []).indexOf(r) >= 0; })) Store.fotoSil(r); });
    kirli = false; tost('Kaydedildi'); location.hash = '#araclar';
  };

  /* ---- Talepler ---- */
  var TF = { durum: '', tur: '', ara: '' };
  var TUR = [['arac', 'Araç sorusu'], ['satis', 'Araç satmak / takas'], ['iletisim', 'İletişim formu'], ['telefon', 'Telefon / galeri']];
  function talepKart(t) {
    var konu = ad(TUR, t.tur) + (t.konu ? ' · ' + t.konu : '') + (t.arac ? ' · ' + t.arac : ''), gec = t.hatirlat && t.durum !== 'kapandi' && t.hatirlat <= bugun();
    return '<div class="talep' + (t.durum === 'yeni' ? ' yeni' : '') + '" data-tid="' + k(t.id) + '"><div class="meta">' + tarih(t.tarih) + ' · ' + k(konu) + '</div><b>' + k(t.ad) + '</b>' + (t.tel ? ' <a href="' + UI.telHref(t.tel) + '">' + k(t.tel) + '</a>' : '') + (t.mesaj ? '<p>' + k(t.mesaj) + '</p>' : '') + (t.not ? '<p class="not">' + k(t.not) + '</p>' : '') + (t.hatirlat ? '<div class="meta' + (gec ? ' gec' : '') + '">Aranacak: ' + gunYaz(t.hatirlat) + '</div>' : '') +
      '<div class="islem"><select data-degis="tdurum" aria-label="Talep durumu">' + secenek(TDURUM, t.durum) + '</select>' + (t.tel ? '<a href="' + UI.telHref(t.tel) + '">Ara</a><a href="' + UI.waKisi(t.tel, 'Merhaba ' + t.ad + ', ' + UI.A.firma + '\'dan yazıyorum.') + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '<button data-is="talep-duzenle">Not / tarih</button>' + (t.tur === 'satis' ? '<button data-is="talep-araca">Araç olarak ekle</button>' : '') + '<button class="tehlike" data-is="talep-sil">Sil</button></div></div>';
  }
  function talepAl(el) { var id = el.closest('[data-tid]').dataset.tid; return Store.talepler().find(function (x) { return x.id === id; }); }
  function talepCiz() {
    var q = TF.ara.toLocaleLowerCase('tr').trim(), l = Store.talepler().filter(function (t) { return (!TF.durum || (TF.durum === 'acik' ? t.durum !== 'kapandi' : t.durum === TF.durum)) && (!TF.tur || t.tur === TF.tur) && (!q || [t.ad, t.tel, t.mesaj, t.arac, t.not].join(' ').toLocaleLowerCase('tr').indexOf(q) >= 0); });
    $('#t-sayi').textContent = l.length; $('#t-liste').innerHTML = l.map(talepKart).join('') || '<div class="pano"><p class="soluk">' + (Store.talepler().length ? 'Bu ölçütlere uyan talep yok.' : 'Henüz talep yok. Telefonla ya da galeride gelen müşterileri “Talep ekle” ile kaydedebilirsiniz.') + '</p></div>';
  }
  function talepler() {
    G.innerHTML = '<div class="baslik-satir"><h1>Talepler <span class="soluk baslik-say" id="t-sayi"></span></h1><button class="btn btn-ana btn-k" data-is="talep-yeni">+ Talep ekle</button></div><div class="suzgec uc"><input type="search" id="t-ara" placeholder="Ad, telefon, araç…" value="' + k(TF.ara) + '"><select data-degis="t-fdurum" aria-label="Durum">' + secenek([['', 'Tüm durumlar'], ['acik', 'Açık olanlar']].concat(TDURUM), TF.durum) + '</select><select data-degis="t-ftur" aria-label="Tür">' + secenek([['', 'Tüm türler']].concat(TUR), TF.tur) + '</select></div><div id="t-liste"></div>';
    talepCiz(); $('#t-ara').addEventListener('input', function () { TF.ara = this.value; talepCiz(); });
  }
  DEGIS['t-fdurum'] = function (e) { TF.durum = e.value; talepCiz(); }; DEGIS['t-ftur'] = function (e) { TF.tur = e.value; talepCiz(); };
  DEGIS.tdurum = function (e) { var t = talepAl(e); t.durum = e.value; Store.talepGuncelle(t); Store.hareketEkle(t.ad + ' talebi: ' + ad(TDURUM, t.durum)); yonlendir(); };
  IS['talep-sil'] = function (b) { var t = talepAl(b); if (confirm(t.ad + ' adlı kişinin talebi silinsin mi?')) { Store.talepSil(t.id); yonlendir(); tost('Talep silindi'); } };
  function talepPencere(t) {
    var acik = Store.araclar().filter(function (a) { return a.durum === 'vitrinde' || a.durum === 'rezerve'; }).map(tamAd);
    pencere(t ? 'Not ve hatırlatma' : 'Talep ekle', '<form data-gonder="talep" data-id="' + k(t ? t.id : '') + '"><div class="form-izgara iki">' + (t ? '' : '<label class="alan">Ad *<input name="ad" required></label><label class="alan">Telefon<input name="tel" type="tel"></label><label class="alan tam">İlgilendiği araç<input name="arac" list="acik-araclar"><datalist id="acik-araclar">' + acik.map(function (x) { return '<option value="' + k(x) + '">'; }).join('') + '</datalist></label>') + '<label class="alan tam">Not<textarea name="not">' + k(t ? t.not : '') + '</textarea></label><label class="alan tam">Tekrar aranacağı gün<input type="date" name="hatirlat" value="' + k(t ? t.hatirlat : '') + '"></label></div><div class="satir-dugme"><button class="btn btn-ana" type="submit">Kaydet</button></div></form>');
  }
  IS['talep-yeni'] = function () { talepPencere(null); }; IS['talep-duzenle'] = function (b) { talepPencere(talepAl(b)); };
  GONDER.talep = function (f, d) { var id = f.dataset.id; dene(function () { if (id) { var t = Store.talepler().find(function (x) { return x.id === id; }); t.not = d.get('not').trim(); t.hatirlat = d.get('hatirlat'); Store.talepGuncelle(t); } else { Store.talepEkle({ tur: 'telefon', ad: d.get('ad').trim(), tel: d.get('tel').trim(), arac: d.get('arac').trim(), not: d.get('not').trim(), hatirlat: d.get('hatirlat') }); Store.hareketEkle(d.get('ad').trim() + ' için talep eklendi'); } }); pencereKapat(); tost('Kaydedildi'); yonlendir(); };
  IS['talep-araca'] = function (b) { var t = talepAl(b), p = String(t.arac || '').split(' '); var km = /^([\d.]+) km/.exec(t.mesaj || ''); var a = { id: '', kategori: 'otomobil', yil: +p[0] || '', marka: p[1] || '', model: p.slice(2).join(' '), paket: '', km: km ? UI.sayiAl(km[1]) : '', yakit: 'Benzin', vites: 'Manuel', fiyat: 0, durum: 'taslak', one: false, fotolar: [], aciklama: '', ilce: 'Akyurt', icNot: [t.konu, t.ad, t.tel, t.mesaj].filter(Boolean).join('\n') }; (['Benzin & LPG', 'Benzin', 'Dizel', 'Hibrit', 'Elektrik']).some(function (y) { if ((t.mesaj || '').indexOf(', ' + y + ',') >= 0) { a.yakit = y; return true; } }); ['Yarı otomatik', 'Otomatik', 'Manuel'].some(function (v) { if ((t.mesaj || '').indexOf(', ' + v) >= 0) { a.vites = v; return true; } }); kaydet(a, 'talepten taslak oluşturuldu'); tost('Taslak araç oluşturuldu'); location.hash = '#arac/' + encodeURIComponent(a.id); };

  /* ---- Site içeriği ---- */
  var LISTE = {
    tarihce: { baslik: 'Tarihçe', ekle: '+ Dönem ekle', alanlar: [['yil', 'Yıl'], ['baslik', 'Başlık'], ['kisa', 'Kısa metin (ana sayfa)', 'uzun'], ['metin', 'Metin (Hakkımızda)', 'uzun'], ['foto', 'Fotoğraf', 'foto'], ['altyazi', 'Fotoğraf altyazısı']] },
    hizmetler: { baslik: 'Bilgi kartları', ekle: '+ Kart ekle', alanlar: [['ikon', 'Simge', [['kalkan', 'Kalkan'], ['el', 'El sıkışma'], ['takas', 'Takas'], ['banka', 'Banka'], ['araba', 'Araba'], ['saat', 'Saat']]], ['baslik', 'Başlık'], ['metin', 'Metin', 'uzun']] },
    sss: { baslik: 'Sık sorulanlar', ekle: '+ Soru ekle', alanlar: [['soru', 'Soru'], ['cevap', 'Cevap', 'uzun']] }
  };
  var IC = null;
  function icerik() {
    IC = Store.icerik(); var A = Store.ayarlar();
    G.innerHTML = '<div class="baslik-satir"><h1>Site içeriği</h1><a class="btn btn-cerceve btn-k" href="../index.html" target="_blank" rel="noopener">Siteyi aç ↗</a></div><div class="sekmeler"><button type="button" data-is="git" data-h="i-ana">Ana sayfa</button>' + Object.keys(LISTE).map(function (n) { return '<button type="button" data-is="git" data-h="i-' + n + '">' + LISTE[n].baslik + '</button>'; }).join('') + '</div>' +
      '<form data-gonder="icerik" data-izle><div class="pano" id="i-ana"><h2>Ana sayfa</h2><div class="form-izgara">' + [['duyuru', 'Duyuru şeridi (boşsa görünmez)'], ['heroUst', 'Üst etiket'], ['heroBaslik', 'Ana başlık']].map(function (x) { return '<label class="alan tam">' + x[1] + '<input name="' + x[0] + '" value="' + k(A[x[0]]) + '"></label>'; }).join('') + [['heroAlt', 'Başlık altı metni'], ['kisaMetin', 'Kısa tanıtım (sayfa altı)']].map(function (x) { return '<label class="alan tam">' + x[1] + '<textarea name="' + x[0] + '">' + k(A[x[0]]) + '</textarea></label>'; }).join('') + '</div></div>' +
      Object.keys(LISTE).map(function (n) { return '<div class="pano" id="i-' + n + '" data-liste="' + n + '"><h2>' + LISTE[n].baslik + '</h2><div class="ogeler"></div><button type="button" class="btn btn-cerceve btn-k" data-is="oge-ekle">' + LISTE[n].ekle + '</button></div>'; }).join('') + '<div class="kaydet-bar"><button class="btn btn-ana" type="submit">Site içeriğini kaydet</button></div></form>';
    Object.keys(LISTE).forEach(ogeCiz);
  }
  function ogeCiz(n) {
    var kutu = $('[data-liste="' + n + '"] .ogeler'), l = IC[n] || [];
    kutu.innerHTML = l.map(function (o, i) {
      return '<div class="oge" data-i="' + i + '"><div class="oge-bas"><b>' + (i + 1) + '</b><span><button type="button" data-is="oge-yukari" aria-label="Yukarı"' + (i === 0 ? ' disabled' : '') + '>↑</button><button type="button" data-is="oge-asagi" aria-label="Aşağı"' + (i === l.length - 1 ? ' disabled' : '') + '>↓</button><button type="button" class="tehlike" data-is="oge-sil">Sil</button></span></div>' + LISTE[n].alanlar.map(function (x) {
        if (x[2] === 'foto') return '<div class="alan">Fotoğraf<div class="oge-foto"><div class="foto">' + (o.foto ? '<img data-ref="' + k(o.foto) + '" alt="">' : '<div class="yok">' + UI.I.fotoYok + '</div>') + '</div><input type="hidden" data-a="foto" value="' + k(o.foto) + '"><label class="btn btn-cerceve btn-k">Değiştir<input type="file" accept="image/*" data-degis="oge-foto"></label>' + (o.foto ? '<button type="button" class="btn btn-cerceve btn-k" data-is="oge-fotosuz">Kaldır</button>' : '') + '</div></div>';
        return '<label class="alan">' + x[1] + (Array.isArray(x[2]) ? '<select data-a="' + x[0] + '">' + secenek(x[2], o[x[0]]) + '</select>' : x[2] === 'uzun' ? '<textarea data-a="' + x[0] + '">' + k(o[x[0]]) + '</textarea>' : '<input data-a="' + x[0] + '" value="' + k(o[x[0]]) + '">') + '</label>';
      }).join('') + '</div>';
    }).join(''); UI.fotolariCoz(kutu);
  }
  function ogeOku(n) { IC[n] = $$('[data-liste="' + n + '"] .oge').map(function (e) { var o = {}; $$('[data-a]', e).forEach(function (x) { o[x.dataset.a] = x.value.trim(); }); return o; }); }
  function ogeIs(b, f) { var n = b.closest('[data-liste]').dataset.liste, e = b.closest('.oge'); ogeOku(n); f(IC[n], e ? +e.dataset.i : -1); kirli = true; ogeCiz(n); }
  IS['oge-ekle'] = function (b) { ogeIs(b, function (l) { l.push({ ikon: 'kalkan' }); }); var y = $$('.oge', b.closest('[data-liste]')).pop(); $('input:not([type=hidden]),select', y).focus(); };
  IS['oge-sil'] = function (b) { if (confirm('Bu kayıt silinsin mi?')) ogeIs(b, function (l, i) { l.splice(i, 1); }); };
  IS['oge-yukari'] = function (b) { ogeIs(b, function (l, i) { l.splice(i - 1, 0, l.splice(i, 1)[0]); }); }; IS['oge-asagi'] = function (b) { ogeIs(b, function (l, i) { l.splice(i + 1, 0, l.splice(i, 1)[0]); }); };
  IS['oge-fotosuz'] = function (b) { ogeIs(b, function (l, i) { l[i].foto = ''; }); };
  DEGIS['oge-foto'] = function (e) { var f = e.files[0]; if (!f) return; kucult(f, 1600).then(Store.fotoKaydet).then(function (key) { ogeIs(e, function (l, i) { l[i].foto = key; }); tost('Fotoğraf eklendi. Kaydetmeyi unutmayın.'); }).catch(function (h) { tost(h.message); }); };
  GONDER.icerik = function (f, d) {
    var y = Store.ayarlar(); ['duyuru', 'heroUst', 'heroBaslik', 'heroAlt', 'kisaMetin'].forEach(function (n) { y[n] = String(d.get(n) || '').trim(); });
    Object.keys(LISTE).forEach(function (n) { ogeOku(n); IC[n] = IC[n].filter(function (o) { return o.baslik || o.metin || o.soru || o.cevap || o.yil; }); });
    dene(function () { Store.ayarlarKaydet(y); Store.icerikKaydet(IC); Store.hareketEkle('Site içeriği güncellendi'); }); kirli = false; Object.keys(LISTE).forEach(ogeCiz); tost('Site içeriği kaydedildi');
  };

  /* ---- Ayarlar ---- */
  function ayarlar() {
    var A = Store.ayarlar(); function alan(et, n, tip, ek) { return '<label class="alan' + (ek ? ' ' + ek : '') + '">' + et + '<input name="' + n + '" type="' + (tip || 'text') + '" value="' + k(A[n]) + '"></label>'; }
    G.innerHTML = '<div class="baslik-satir"><h1>Ayarlar</h1></div><form data-gonder="ayar" data-izle>' +
      '<div class="pano"><h2>Firma ve iletişim</h2><div class="form-izgara">' + alan('Marka adı', 'firma') + alan('Ticari unvan', 'tescil') + alan('Logo altı yazı', 'slogan') + alan('Telefon 1', 'tel1', 'tel') + alan('Telefon 2', 'tel2', 'tel') + alan('WhatsApp numarası', 'whatsapp', 'tel') + alan('E-posta', 'eposta', 'email') + alan('Adres (1. satır)', 'adres') + alan('Adres (2. satır)', 'adres2') + alan('Harita araması (Google Maps)', 'harita', '', 'tam') + '</div></div>' +
      '<div class="pano"><h2>Çalışma saatleri</h2><div id="saatler"></div><button type="button" class="btn btn-cerceve btn-k" data-is="saat-ekle">+ Satır ekle</button></div>' +
      '<div class="pano"><h2>Sosyal medya ve ilan sayfaları</h2><div class="form-izgara iki">' + alan('Facebook', 'facebook', 'url') + alan('Instagram', 'instagram', 'url') + alan('Otonomi mağazası', 'otonomi', 'url') + alan('sahibinden.com mağazası', 'sahibinden', 'url') + '</div></div>' +
      '<div class="kaydet-bar"><button class="btn btn-ana" type="submit">Ayarları kaydet</button></div></form>' +
      '<div class="pano" style="margin-top:28px"><h2>Yedekleme</h2><p class="soluk kucuk" id="yedek-bilgi" style="margin-bottom:12px"></p><div class="dugme-grup"><button class="btn btn-cerceve btn-k" data-is="yedek-al">Yedek indir</button><label class="btn btn-cerceve btn-k">Yedek yükle<input type="file" data-degis="yedek" accept="application/json,.json"></label><button class="btn btn-cerceve btn-k tehlike" data-is="sifirla">Örnek verilere dön</button></div></div>';
    saatCiz(A.saatler || []);
    Store.fotoSayisi().then(function (n) { var b = $('#yedek-bilgi'); if (b) b.textContent = 'Yedek dosyası araçları, satışları, talepleri, site içeriğini ve panelden yüklenen fotoğrafları (' + n + ' adet) içerir. Müşteri bilgisi de içerdiği için dosyayı paylaşmayın.'; });
  }
  function saatCiz(l) { $('#saatler').innerHTML = l.map(function (s, i) { return '<div class="masraf" data-i="' + i + '"><input data-s="0" aria-label="Gün" value="' + k(s[0]) + '"><input data-s="1" aria-label="Saat" value="' + k(s[1]) + '"><button type="button" class="tehlike" data-is="saat-sil" aria-label="Satırı sil">✕</button></div>'; }).join(''); }
  function saatOku() { return $$('#saatler .masraf').map(function (m) { return [$('[data-s="0"]', m).value.trim(), $('[data-s="1"]', m).value.trim()]; }); }
  IS['saat-ekle'] = function () { saatCiz(saatOku().concat([['', '']])); kirli = true; }; IS['saat-sil'] = function (b) { var l = saatOku(); l.splice(+b.closest('.masraf').dataset.i, 1); saatCiz(l); kirli = true; };
  GONDER.ayar = function (f, d) { var y = Store.ayarlar(); ['firma', 'tescil', 'slogan', 'tel1', 'tel2', 'whatsapp', 'eposta', 'adres', 'adres2', 'harita', 'facebook', 'instagram', 'otonomi', 'sahibinden'].forEach(function (n) { y[n] = String(d.get(n) || '').trim(); }); y.saatler = saatOku().filter(function (s) { return s[0]; }); if (!y.tel1) return tost('Telefon 1 boş bırakılamaz'); dene(function () { Store.ayarlarKaydet(y); Store.hareketEkle('Ayarlar güncellendi'); }); kirli = false; tost('Ayarlar kaydedildi'); };
  IS['yedek-al'] = function () { tost('Yedek hazırlanıyor…'); Store.disaAktar().then(function (o) { indir('bilkar-yedek-' + bugun() + '.json', JSON.stringify(o), 'application/json'); tost('Yedek indirildi'); }).catch(function (e) { tost('Yedek alınamadı: ' + e.message); }); };
  DEGIS.yedek = function (e) { var f = e.files[0]; e.value = ''; if (!f || !confirm('Yedekteki veriler şu anki verilerin yerine geçecek. Devam edilsin mi?')) return; f.text().then(function (t) { return Store.iceAktar(JSON.parse(t)); }).then(function () { kirli = false; Store.hareketEkle('Yedek yüklendi'); tost('Yedek yüklendi'); yonlendir(); }).catch(function (h) { tost('Yedek okunamadı: ' + h.message); }); };
  IS.sifirla = function () { if (confirm('Panelde yaptığınız tüm değişiklikler, satışlar ve talepler silinip örnek veriler geri yüklenecek. Önce yedek almanız önerilir. Devam edilsin mi?')) { Store.sifirla(); kirli = false; tost('Örnek veriler yüklendi'); yonlendir(); } };

  var EKRAN = { ozet: ozet, araclar: araclar, arac: aracForm, satislar: satislar, talepler: talepler, icerik: icerik, ayarlar: ayarlar };
  if (oturum()) uygGoster(); else girisGoster();
})();
