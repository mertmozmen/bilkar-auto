/* Bilkar Auto — yönetim paneli (DEMO: veriler bu tarayıcıda) */
(function () {
  var SIFRE = 'bilkar2026';
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var k = UI.kacis;
  var G = $('#gorunum');
  function tost(m) { var t = $('#tost'); t.textContent = m; t.classList.add('goster'); clearTimeout(t._z); t._z = setTimeout(function () { t.classList.remove('goster'); }, 2200); }
  function tarih(ts) { return new Date(ts).toLocaleString('tr-TR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); }

  /* Giriş */
  function oturum() { return sessionStorage.getItem('bilkar.oturum') === '1'; }
  function girisGoster() { $('#giris').hidden = false; $('#uygulama').hidden = true; }
  function uygGoster() { $('#giris').hidden = true; $('#uygulama').hidden = false; yonlendir(); }
  $('#giris-form').addEventListener('submit', function (e) { e.preventDefault(); if ($('#giris-sifre').value === SIFRE) { sessionStorage.setItem('bilkar.oturum', '1'); uygGoster(); } else { $('#giris-hata').classList.add('goster'); } });
  $('#cikis').addEventListener('click', function () { sessionStorage.removeItem('bilkar.oturum'); girisGoster(); });

  /* Yönlendirme */
  function yonlendir() {
    if (!oturum()) return girisGoster();
    var h = (location.hash || '#ozet').slice(1).split('/'); var g = h[0];
    var aktif = g === 'arac' ? (h[1] === 'yeni' ? 'yeni' : 'araclar') : g;
    Array.prototype.forEach.call(document.querySelectorAll('[data-g]'), function (a) { a.classList.toggle('aktif', a.getAttribute('data-g') === aktif); });
    var yeni = Store.talepler().filter(function (t) { return t.durum === 'yeni'; }).length; var s = $('#talep-say'); s.textContent = yeni; s.classList.toggle('var', yeni > 0);
    window.scrollTo(0, 0);
    ({ ozet: ozet, araclar: araclar, arac: function () { aracForm(h[1]); }, talepler: talepler, ayarlar: ayarlar }[g] || ozet)();
  }
  window.addEventListener('hashchange', yonlendir);

  /* Özet */
  function ozet() {
    var l = Store.araclar(); var vit = l.filter(function (a) { return a.durum === 'vitrinde'; }); var rez = l.filter(function (a) { return a.durum === 'rezerve'; }); var sat = l.filter(function (a) { return a.durum === 'satildi'; });
    var deger = vit.reduce(function (t, a) { return t + (a.fiyat || 0); }, 0); var talep = Store.talepler(); var yeni = talep.filter(function (t) { return t.durum === 'yeni'; });
    G.innerHTML = '<div class="baslik-satir"><h1>Özet</h1><a class="btn btn-ana btn-k" href="#arac/yeni">+ Yeni araç</a></div>' +
      '<div class="kutular"><div class="kutu"><b>' + vit.length + '</b><span>Vitrinde</span></div><div class="kutu"><b>' + rez.length + '</b><span>Rezerve</span></div><div class="kutu"><b>' + sat.length + '</b><span>Satıldı</span></div><div class="kutu"><b>' + UI.fiyat(deger) + '</b><span>Vitrin toplam değeri</span></div><div class="kutu"><b>' + yeni.length + '</b><span>Yeni talep</span></div></div>' +
      '<div class="pano"><h2>Son talepler</h2>' + (talep.slice(0, 5).map(talepKart).join('') || '<p class="soluk kucuk">Henüz talep yok. Sitedeki formlardan gelen mesajlar burada görünür.</p>') + (talep.length > 5 ? '<a class="btn btn-cerceve btn-k" href="#talepler">Tümünü gör</a>' : '') + '</div>' +
      '<div class="pano"><h2>Hızlı işlemler</h2><div class="satir-dugme" style="margin-top:0"><a class="btn btn-cerceve btn-k" href="#araclar">Araçları yönet</a><a class="btn btn-cerceve btn-k" href="#ayarlar">İletişim bilgileri</a><a class="btn btn-cerceve btn-k" href="../index.html" target="_blank" rel="noopener">Siteyi aç ↗</a></div></div>';
    talepOlaylari();
  }

  /* Araç listesi */
  function araclar() {
    var l = Store.araclar(); var ara = '';
    function satir(a, i) {
      var kapak = a.fotolar && a.fotolar[0];
      return '<tr data-id="' + k(a.id) + '"><td>' + (kapak ? '<img class="mini" data-ref="' + k(UI.kucukRef(kapak)) + '" alt="">' : '<div class="mini"></div>') + '</td><td><b>' + k(UI.baslik(a)) + '</b><br><span class="soluk kucuk">' + k(a.paket || '') + ' · ' + UI.km(a.km) + ' · ' + k(a.yakit) + ' · ' + k(a.vites) + '</span></td><td><b>' + UI.fiyat(a.fiyat) + '</b></td>' +
        '<td><select data-durum><option value="vitrinde"' + (a.durum === 'vitrinde' ? ' selected' : '') + '>Vitrinde</option><option value="rezerve"' + (a.durum === 'rezerve' ? ' selected' : '') + '>Rezerve</option><option value="satildi"' + (a.durum === 'satildi' ? ' selected' : '') + '>Satıldı</option></select> <label class="anahtar"><input type="checkbox" data-one' + (a.one ? ' checked' : '') + '> Öne çıkan</label></td>' +
        '<td><div class="islem"><a href="#arac/' + encodeURIComponent(a.id) + '">Düzenle</a><a href="../arac.html?id=' + encodeURIComponent(a.id) + '" target="_blank" rel="noopener">Gör</a><button data-yukari' + (i === 0 ? ' disabled' : '') + '>↑</button><button data-asagi' + (i === l.length - 1 ? ' disabled' : '') + '>↓</button><button class="tehlike" data-sil>Sil</button></div></td></tr>';
    }
    G.innerHTML = '<div class="baslik-satir"><h1>Araçlar <span class="soluk" style="font-size:16px;font-weight:500">' + l.length + ' kayıt</span></h1><div style="display:flex;gap:8px;flex-wrap:wrap"><input type="search" id="p-ara" placeholder="Ara…" style="width:220px"><a class="btn btn-ana btn-k" href="#arac/yeni">+ Yeni araç</a></div></div>' +
      '<div class="pano" style="padding:0;overflow:hidden"><table class="tablo"><thead><tr><th>Foto</th><th>Araç</th><th>Fiyat</th><th>Durum</th><th>İşlem</th></tr></thead><tbody id="p-liste">' + l.map(satir).join('') + '</tbody></table></div>';
    UI.fotolariCoz(G);
    $('#p-ara').addEventListener('input', function () { var q = this.value.toLocaleLowerCase('tr'); Array.prototype.forEach.call(G.querySelectorAll('tbody tr'), function (tr) { tr.style.display = tr.textContent.toLocaleLowerCase('tr').indexOf(q) >= 0 ? '' : 'none'; }); });
    G.addEventListener('change', function (e) {
      var tr = e.target.closest('tr'); if (!tr) return; var a = Store.arac(tr.getAttribute('data-id')); if (!a) return;
      if (e.target.hasAttribute('data-durum')) { a.durum = e.target.value; Store.aracKaydet(a); tost('Durum güncellendi'); }
      if (e.target.hasAttribute('data-one')) { a.one = e.target.checked; Store.aracKaydet(a); tost(a.one ? 'Öne çıkanlara eklendi' : 'Öne çıkanlardan çıkarıldı'); }
    });
    G.addEventListener('click', function (e) {
      var tr = e.target.closest('tr'); if (!tr) return; var id = tr.getAttribute('data-id');
      if (e.target.hasAttribute('data-sil')) { var a = Store.arac(id); if (confirm(UI.baslik(a) + ' silinsin mi? Bu işlem geri alınamaz.')) { (a.fotolar || []).forEach(Store.fotoSil); Store.aracSil(id); araclar(); tost('Araç silindi'); } }
      if (e.target.hasAttribute('data-yukari') || e.target.hasAttribute('data-asagi')) { var ids = Store.araclar().map(function (x) { return x.id; }); var i = ids.indexOf(id); var j = e.target.hasAttribute('data-yukari') ? i - 1 : i + 1; if (j < 0 || j >= ids.length) return; ids.splice(i, 1); ids.splice(j, 0, id); Store.aracSirala(ids); araclar(); }
    });
  }

  /* Araç formu */
  function kucult(file, maxPx) {
    return new Promise(function (res, rej) {
      var img = new Image(); var url = URL.createObjectURL(file);
      img.onload = function () { var s = Math.min(1, maxPx / Math.max(img.width, img.height)); var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); c.toBlob(function (b) { b ? res(b) : rej(new Error('Görsel işlenemedi')); }, 'image/jpeg', 0.84); };
      img.onerror = function () { rej(new Error('Görsel okunamadı')); }; img.src = url;
    });
  }
  function aracForm(id) {
    var yeni = !id || id === 'yeni'; var a = yeni ? { id: '', kategori: 'otomobil', marka: '', model: '', paket: '', yil: new Date().getFullYear(), km: '', yakit: 'Benzin', vites: 'Otomatik', renk: '', kasa: '', motor: '', guc: '', fiyat: '', durum: 'vitrinde', one: false, fotolar: [], aciklama: '', ilce: 'Akyurt' } : Store.arac(decodeURIComponent(id));
    if (!a) { G.innerHTML = '<div class="bos">Araç bulunamadı.</div>'; return; }
    var fotolar = (a.fotolar || []).slice();
    function sec(ad, deg, secenekler) { return '<select name="' + ad + '">' + secenekler.map(function (s) { return '<option value="' + k(s[0]) + '"' + (s[0] === deg ? ' selected' : '') + '>' + k(s[1]) + '</option>'; }).join('') + '</select>'; }
    function alan(et, ad, deg, tip, ek) { return '<label class="alan' + (ek ? ' ' + ek : '') + '">' + et + '<input name="' + ad + '" type="' + (tip || 'text') + '" value="' + k(deg) + '"' + (tip === 'number' ? ' inputmode="numeric"' : '') + '></label>'; }
    G.innerHTML = '<div class="baslik-satir"><h1>' + (yeni ? 'Yeni araç' : 'Aracı düzenle') + '</h1><a class="btn btn-cerceve btn-k" href="#araclar">← Listeye dön</a></div>' +
      '<form id="arac-form"><div class="pano"><h2>Araç bilgileri</h2><div class="form-izgara">' +
      alan('Marka', 'marka', a.marka) + alan('Model', 'model', a.model) + alan('Paket / donanım', 'paket', a.paket) +
      alan('Yıl', 'yil', a.yil, 'number') + alan('Kilometre', 'km', a.km, 'number') + alan('Fiyat (₺)', 'fiyat', a.fiyat, 'number') +
      '<label class="alan">Kategori' + sec('kategori', a.kategori, [['otomobil', 'Otomobil'], ['suv', 'SUV & Arazi'], ['ticari', 'Ticari'], ['motosiklet', 'Motosiklet']]) + '</label>' +
      '<label class="alan">Yakıt' + sec('yakit', a.yakit, [['Benzin', 'Benzin'], ['Dizel', 'Dizel'], ['Benzin & LPG', 'Benzin & LPG'], ['Hibrit', 'Hibrit'], ['Elektrik', 'Elektrik']]) + '</label>' +
      '<label class="alan">Vites' + sec('vites', a.vites, [['Otomatik', 'Otomatik'], ['Manuel', 'Manuel'], ['Yarı otomatik', 'Yarı otomatik']]) + '</label>' +
      alan('Renk', 'renk', a.renk) + alan('Kasa tipi', 'kasa', a.kasa) + alan('Motor hacmi', 'motor', a.motor) + alan('Güç (hp)', 'guc', a.guc) + alan('İlçe', 'ilce', a.ilce) +
      '<label class="alan">Durum' + sec('durum', a.durum, [['vitrinde', 'Vitrinde'], ['rezerve', 'Rezerve'], ['satildi', 'Satıldı']]) + '</label>' +
      '<label class="alan tam">Açıklama<textarea name="aciklama">' + k(a.aciklama) + '</textarea></label>' +
      '<label class="anahtar tam"><input type="checkbox" name="one"' + (a.one ? ' checked' : '') + '> Ana sayfada öne çıkar</label></div></div>' +
      '<div class="pano"><h2>Fotoğraflar <span class="soluk kucuk" style="font-weight:400">— ilk fotoğraf kapak olur</span></h2><label class="yukle">Fotoğraf seçin ya da buraya sürükleyin<br><span class="kucuk">JPG/PNG · otomatik küçültülür (en fazla 1600 px)</span><input type="file" id="foto-sec" accept="image/*" multiple hidden></label><div class="fotolar" id="foto-liste"></div></div>' +
      '<div class="satir-dugme"><button class="btn btn-ana" type="submit">Kaydet</button><a class="btn btn-cerceve" href="#araclar">Vazgeç</a>' + (yeni ? '' : '<button class="btn btn-cerceve" type="button" id="arac-sil" style="margin-left:auto;color:var(--kirmizi)">Aracı sil</button>') + '</div></form>';
    function fotolariCiz() {
      var L = $('#foto-liste'); L.innerHTML = fotolar.map(function (f, i) { return '<div class="f" data-i="' + i + '">' + (i === 0 ? '<span class="etiket">KAPAK</span>' : '') + '<img data-ref="' + k(UI.kucukRef(f)) + '" alt=""><div class="araclar"><button type="button" data-sol title="Sola al">←</button><button type="button" data-kapak title="Kapak yap">★</button><button type="button" data-sag title="Sağa al">→</button><button type="button" data-fsil title="Kaldır" style="color:var(--kirmizi)">✕</button></div></div>'; }).join('') || '<p class="soluk kucuk" style="grid-column:1/-1">Henüz fotoğraf yok.</p>';
      UI.fotolariCoz(L);
    }
    fotolariCiz();
    $('#foto-liste').addEventListener('click', function (e) {
      var d = e.target.closest('.f'); if (!d) return; var i = +d.getAttribute('data-i');
      if (e.target.hasAttribute('data-fsil')) { var ref = fotolar.splice(i, 1)[0]; Store.fotoSil(ref); }
      else if (e.target.hasAttribute('data-kapak')) { fotolar.unshift(fotolar.splice(i, 1)[0]); }
      else if (e.target.hasAttribute('data-sol') && i > 0) { var t = fotolar[i - 1]; fotolar[i - 1] = fotolar[i]; fotolar[i] = t; }
      else if (e.target.hasAttribute('data-sag') && i < fotolar.length - 1) { var u = fotolar[i + 1]; fotolar[i + 1] = fotolar[i]; fotolar[i] = u; }
      else return; fotolariCiz();
    });
    function dosyalar(fs) {
      var liste = Array.prototype.filter.call(fs, function (f) { return /^image\//.test(f.type); }); if (!liste.length) return;
      tost(liste.length + ' fotoğraf işleniyor…');
      liste.reduce(function (p, f) { return p.then(function () { return kucult(f, 1600).then(Store.fotoKaydet).then(function (key) { fotolar.push(key); fotolariCiz(); }); }); }, Promise.resolve()).then(function () { tost('Fotoğraflar eklendi. Kaydetmeyi unutmayın.'); }).catch(function (e) { tost('Hata: ' + e.message); });
    }
    $('#foto-sec').addEventListener('change', function () { dosyalar(this.files); this.value = ''; });
    var y = $('.yukle'); y.addEventListener('dragover', function (e) { e.preventDefault(); y.style.borderColor = 'var(--kirmizi)'; }); y.addEventListener('dragleave', function () { y.style.borderColor = ''; }); y.addEventListener('drop', function (e) { e.preventDefault(); y.style.borderColor = ''; dosyalar(e.dataTransfer.files); });
    $('#arac-form').addEventListener('submit', function (e) {
      e.preventDefault(); var fd = new FormData(e.target);
      ['marka', 'model', 'paket', 'kategori', 'yakit', 'vites', 'renk', 'kasa', 'motor', 'guc', 'ilce', 'durum', 'aciklama'].forEach(function (f) { a[f] = String(fd.get(f) || '').trim(); });
      a.yil = +fd.get('yil') || ''; a.km = fd.get('km') === '' ? '' : +fd.get('km'); a.fiyat = +fd.get('fiyat') || 0; a.one = !!fd.get('one'); a.fotolar = fotolar;
      if (!a.marka || !a.model) { tost('Marka ve model zorunlu'); return; }
      Store.aracKaydet(a); tost('Kaydedildi'); location.hash = '#araclar';
    });
    var sil = $('#arac-sil'); if (sil) sil.addEventListener('click', function () { if (confirm('Bu araç silinsin mi?')) { fotolar.forEach(Store.fotoSil); Store.aracSil(a.id); tost('Silindi'); location.hash = '#araclar'; } });
  }

  /* Talepler */
  function talepKart(t) {
    var konu = t.tur === 'arac' ? 'Araç: ' + k(t.arac) : (t.konu ? k(t.konu) : 'İletişim formu');
    return '<div class="talep' + (t.durum === 'yeni' ? ' yeni' : '') + '" data-id="' + k(t.id) + '"><div><div class="meta">' + tarih(t.tarih) + ' · ' + konu + '</div><b>' + k(t.ad) + '</b> · <a href="' + UI.telHref(t.tel) + '">' + k(t.tel) + '</a>' + (t.mesaj ? '<p style="margin-top:6px">' + k(t.mesaj) + '</p>' : '') + '</div><div class="islem" style="align-content:start"><select data-tdurum><option value="yeni"' + (t.durum === 'yeni' ? ' selected' : '') + '>Yeni</option><option value="arandi"' + (t.durum === 'arandi' ? ' selected' : '') + '>Arandı</option><option value="kapandi"' + (t.durum === 'kapandi' ? ' selected' : '') + '>Kapandı</option></select><a href="' + UI.waHref('Merhaba ' + t.ad + ', Bilkar Auto\'dan arıyoruz.').replace(/wa\.me\/\d+/, 'wa.me/' + String(t.tel || '').replace(/\D/g, '').replace(/^0/, '90')) + '" target="_blank" rel="noopener">WhatsApp</a><button class="tehlike" data-tsil>Sil</button></div></div>';
  }
  function talepOlaylari() {
    G.addEventListener('change', function (e) { if (!e.target.hasAttribute('data-tdurum')) return; var id = e.target.closest('.talep').getAttribute('data-id'); var t = Store.talepler().find(function (x) { return x.id === id; }); if (t) { t.durum = e.target.value; Store.talepGuncelle(t); yonlendir(); } });
    G.addEventListener('click', function (e) { if (!e.target.hasAttribute('data-tsil')) return; var id = e.target.closest('.talep').getAttribute('data-id'); if (confirm('Talep silinsin mi?')) { Store.talepSil(id); yonlendir(); } });
  }
  function talepler() {
    var l = Store.talepler();
    G.innerHTML = '<div class="baslik-satir"><h1>Talepler <span class="soluk" style="font-size:16px;font-weight:500">' + l.length + '</span></h1></div>' + (l.map(talepKart).join('') || '<div class="pano"><p class="soluk">Henüz talep yok. Sitedeki "Sizi arayalım" ve iletişim formları buraya düşer; canlı yayında ayrıca e-posta/WhatsApp bildirimi gönderilir.</p></div>');
    talepOlaylari();
  }

  /* Ayarlar */
  function ayarlar() {
    var A = Store.ayarlar();
    function alan(et, ad, tip, ek) { return '<label class="alan' + (ek ? ' ' + ek : '') + '">' + et + (tip === 'textarea' ? '<textarea name="' + ad + '">' + k(A[ad]) + '</textarea>' : '<input name="' + ad + '" value="' + k(A[ad]) + '">') + '</label>'; }
    G.innerHTML = '<div class="baslik-satir"><h1>Ayarlar</h1></div><form id="ayar-form">' +
      '<div class="pano"><h2>Firma ve iletişim</h2><div class="form-izgara">' + alan('Marka adı', 'firma') + alan('Ticari unvan', 'tescil') + alan('Slogan (logo altı)', 'slogan') + alan('Telefon 1', 'tel1') + alan('Telefon 2', 'tel2') + alan('WhatsApp (90 ile, örn. 905413671992)', 'whatsapp') + alan('E-posta', 'eposta') + alan('Adres (1. satır)', 'adres') + alan('Adres (2. satır)', 'adres2') + alan('Harita araması (Google Maps)', 'harita', '', 'yarim') + '<label class="alan">Çalışma saatleri (satır başına "Gün | Saat")<textarea name="saatler">' + k((A.saatler || []).map(function (s) { return s[0] + ' | ' + s[1]; }).join('\n')) + '</textarea></label></div></div>' +
      '<div class="pano"><h2>Sosyal ve ilan kanalları</h2><div class="form-izgara">' + alan('Facebook', 'facebook') + alan('Instagram', 'instagram') + alan('Otonomi mağazası', 'otonomi') + alan('sahibinden.com mağazası', 'sahibinden') + '</div></div>' +
      '<div class="pano"><h2>Ana sayfa metinleri</h2><div class="form-izgara">' + alan('Üst etiket', 'heroUst', '', 'tam') + alan('Ana başlık', 'heroBaslik', '', 'tam') + alan('Alt metin', 'heroAlt', 'textarea', 'tam') + alan('Kısa tanıtım (footer)', 'kisaMetin', 'textarea', 'tam') + '</div></div>' +
      '<div class="satir-dugme"><button class="btn btn-ana" type="submit">Ayarları kaydet</button></div></form>' +
      '<div class="pano" style="margin-top:28px"><h2>Yedekleme ve sıfırlama</h2><p class="soluk kucuk" style="margin-bottom:12px">Demo modunda tüm veriler bu tarayıcıdadır. Başka bir cihaza taşımak için yedek indirip oradan yükleyin.</p><div class="satir-dugme" style="margin-top:0"><button class="btn btn-cerceve btn-k" id="yedek-al">Yedek indir (JSON)</button><label class="btn btn-cerceve btn-k">Yedek yükle<input type="file" id="yedek-yukle" accept="application/json" hidden></label><button class="btn btn-cerceve btn-k" id="sifirla" style="color:var(--kirmizi)">Örnek verilere dön</button></div></div>';
    $('#ayar-form').addEventListener('submit', function (e) {
      e.preventDefault(); var fd = new FormData(e.target); var y = {};
      ['firma', 'tescil', 'slogan', 'tel1', 'tel2', 'whatsapp', 'eposta', 'adres', 'adres2', 'harita', 'facebook', 'instagram', 'otonomi', 'sahibinden', 'heroUst', 'heroBaslik', 'heroAlt', 'kisaMetin'].forEach(function (f) { y[f] = String(fd.get(f) || '').trim(); });
      y.saatler = String(fd.get('saatler') || '').split('\n').map(function (s) { return s.split('|').map(function (x) { return x.trim(); }); }).filter(function (s) { return s[0]; }).map(function (s) { return [s[0], s[1] || '']; });
      Store.ayarlarKaydet(Object.assign({}, A, y)); tost('Ayarlar kaydedildi');
    });
    $('#yedek-al').addEventListener('click', function () { var b = new Blob([JSON.stringify(Store.disaAktar(), null, 2)], { type: 'application/json' }); var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'bilkar-yedek-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); });
    $('#yedek-yukle').addEventListener('change', function () { var f = this.files[0]; if (!f) return; f.text().then(function (t) { Store.iceAktar(JSON.parse(t)); tost('Yedek yüklendi'); yonlendir(); }).catch(function (e) { tost('Yedek okunamadı: ' + e.message); }); });
    $('#sifirla').addEventListener('click', function () { if (confirm('Panelde yaptığınız tüm değişiklikler silinip örnek veriler geri yüklenecek. Devam edilsin mi?')) { Store.sifirla(); tost('Örnek veriler yüklendi'); yonlendir(); } });
  }

  if (oturum()) uygGoster(); else girisGoster();
})();
