/* Bilkar Auto — veri katmanı (DEMO MODU)
   Tüm veriler bu tarayıcıda tutulur: ayarlar/araçlar/talepler localStorage'da,
   panelden yüklenen fotoğraflar IndexedDB'de. Canlıya geçişte bu dosyadaki
   fonksiyonlar Supabase (veya Hostinger PHP) uçlarına bağlanır; sayfalar değişmez. */
window.Store = (function () {
  var K = { ayarlar: 'bilkar.ayarlar', araclar: 'bilkar.araclar', talepler: 'bilkar.talepler', icerik: 'bilkar.icerik', hareketler: 'bilkar.hareketler' };
  var seed = window.BILKAR_SEED || { ayarlar: {}, araclar: [] };
  function oku(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function yaz(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  function yeniId(on) { return on + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function kopya(v) { return JSON.parse(JSON.stringify(v)); }

  function ayarlar() { return Object.assign({}, kopya(seed.ayarlar), oku(K.ayarlar) || {}); }
  function ayarlarKaydet(a) { yaz(K.ayarlar, a); }

  /* Site içeriği: tarihçe, hizmet kartları, sık sorulanlar */
  function icerik() { return Object.assign({}, kopya(seed.icerik || {}), oku(K.icerik) || {}); }
  function icerikKaydet(v) { yaz(K.icerik, v); }

  /* Panelde yapılan işlemlerin kaydı (son 100) */
  function hareketler() { return oku(K.hareketler) || []; }
  function hareketEkle(metin) { var l = hareketler(); l.unshift({ tarih: Date.now(), metin: metin }); yaz(K.hareketler, l.slice(0, 100)); }

  function araclar() { var v = oku(K.araclar); return Array.isArray(v) ? v : kopya(seed.araclar); }
  /* Ziyaretçiye açık liste: taslaklar görünmez */
  function vitrin() { return araclar().filter(function (a) { return a.durum !== 'taslak'; }); }
  function arac(id) { return araclar().find(function (a) { return a.id === id; }) || null; }
  function aracKaydet(a) {
    var l = araclar(); var i = l.findIndex(function (x) { return x.id === a.id; });
    a.guncelleme = Date.now();
    if (i >= 0) l[i] = a; else { a.id = a.id || yeniId('a'); a.olusturma = Date.now(); l.unshift(a); }
    yaz(K.araclar, l); return a;
  }
  function aracSil(id) { yaz(K.araclar, araclar().filter(function (a) { return a.id !== id; })); }
  function aracSirala(ids) { var l = araclar(); l.sort(function (a, b) { return ids.indexOf(a.id) - ids.indexOf(b.id); }); yaz(K.araclar, l); }
  function sifirla() { Object.keys(K).forEach(function (k) { localStorage.removeItem(K[k]); }); }

  function talepler() { return oku(K.talepler) || []; }
  function talepEkle(t) { var l = talepler(); t.id = yeniId('t'); t.tarih = Date.now(); t.durum = t.durum || 'yeni'; l.unshift(t); yaz(K.talepler, l); return t; }
  function talepGuncelle(t) { var l = talepler(); var i = l.findIndex(function (x) { return x.id === t.id; }); if (i >= 0) l[i] = t; yaz(K.talepler, l); }
  function talepSil(id) { yaz(K.talepler, talepler().filter(function (t) { return t.id !== id; })); }

  /* Fotoğraflar: 'assets/...' = dosya yolu, 'idb:...' = tarayıcıda saklanan yükleme */
  var dbp = null;
  function db() {
    if (!dbp) dbp = new Promise(function (res, rej) {
      var r = indexedDB.open('bilkar-foto', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('foto'); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function fotoKaydet(blob) {
    var key = 'idb:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    return db().then(function (d) { return new Promise(function (res, rej) {
      var tx = d.transaction('foto', 'readwrite'); tx.objectStore('foto').put(blob, key);
      tx.oncomplete = function () { res(key); }; tx.onerror = function () { rej(tx.error); };
    }); });
  }
  function fotoSil(key) {
    if (!key || key.indexOf('idb:') !== 0) return Promise.resolve();
    return db().then(function (d) { return new Promise(function (res) { var tx = d.transaction('foto', 'readwrite'); tx.objectStore('foto').delete(key); tx.oncomplete = res; tx.onerror = res; }); });
  }
  var urlOnbellek = {};
  function fotoUrl(ref) {
    if (!ref) return Promise.resolve('');
    if (ref.indexOf('idb:') !== 0) return Promise.resolve(ref);
    if (urlOnbellek[ref]) return Promise.resolve(urlOnbellek[ref]);
    return db().then(function (d) { return new Promise(function (res) {
      var r = d.transaction('foto').objectStore('foto').get(ref);
      r.onsuccess = function () { var u = r.result ? URL.createObjectURL(r.result) : ''; urlOnbellek[ref] = u; res(u); };
      r.onerror = function () { res(''); };
    }); });
  }
  function fotoSayisi() { return db().then(function (d) { return new Promise(function (res) { var r = d.transaction('foto').objectStore('foto').count(); r.onsuccess = function () { res(r.result); }; r.onerror = function () { res(0); }; }); }); }

  /* Yedek, panelden yüklenen fotoğrafları da içerir */
  function idbRefler() {
    var r = {}; function ekle(x) { if (x && x.indexOf('idb:') === 0) r[x] = 1; }
    araclar().forEach(function (a) { (a.fotolar || []).forEach(ekle); }); (icerik().tarihce || []).forEach(function (t) { ekle(t.foto); });
    return Object.keys(r);
  }
  function fotoBlob(ref) { return db().then(function (d) { return new Promise(function (res) { var r = d.transaction('foto').objectStore('foto').get(ref); r.onsuccess = function () { res(r.result || null); }; r.onerror = function () { res(null); }; }); }); }
  function dataUrl(blob) { return new Promise(function (res, rej) { var f = new FileReader(); f.onload = function () { res(f.result); }; f.onerror = function () { rej(f.error); }; f.readAsDataURL(blob); }); }
  function disaAktar() {
    var refs = idbRefler();
    return Promise.all(refs.map(function (r) { return fotoBlob(r).then(function (b) { return b ? dataUrl(b) : null; }); })).then(function (l) {
      var f = {}; refs.forEach(function (r, i) { if (l[i]) f[r] = l[i]; });
      return { surum: 2, tarih: new Date().toISOString(), ayarlar: ayarlar(), icerik: icerik(), araclar: araclar(), talepler: talepler(), hareketler: hareketler(), fotolar: f };
    });
  }
  function iceAktar(o) {
    if (!o || !Array.isArray(o.araclar)) return Promise.reject(new Error('Geçersiz yedek dosyası'));
    var f = o.fotolar || {}; var adlar = Object.keys(f).filter(function (r) { return r.indexOf('idb:') === 0 && /^data:image\//.test(f[r]); });
    return Promise.all(adlar.map(function (r) { return fetch(f[r]).then(function (x) { return x.blob(); }); })).then(function (bl) {
      if (!bl.length) return;
      return db().then(function (d) { return new Promise(function (res, rej) { var tx = d.transaction('foto', 'readwrite'); bl.forEach(function (b, i) { tx.objectStore('foto').put(b, adlar[i]); }); tx.oncomplete = res; tx.onerror = function () { rej(tx.error); }; }); });
    }).then(function () {
      yaz(K.araclar, o.araclar);
      ['ayarlar', 'icerik', 'talepler', 'hareketler'].forEach(function (k) { if (o[k]) yaz(K[k], o[k]); });
    });
  }

  return { MOD: 'yerel', ayarlar: ayarlar, ayarlarKaydet: ayarlarKaydet, icerik: icerik, icerikKaydet: icerikKaydet, hareketler: hareketler, hareketEkle: hareketEkle, araclar: araclar, vitrin: vitrin, arac: arac, aracKaydet: aracKaydet, aracSil: aracSil, aracSirala: aracSirala, sifirla: sifirla,
    talepler: talepler, talepEkle: talepEkle, talepGuncelle: talepGuncelle, talepSil: talepSil,
    fotoKaydet: fotoKaydet, fotoSil: fotoSil, fotoUrl: fotoUrl, fotoSayisi: fotoSayisi, disaAktar: disaAktar, iceAktar: iceAktar };
})();
