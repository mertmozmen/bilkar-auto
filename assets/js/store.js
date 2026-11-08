/* Bilkar Auto — veri katmanı (DEMO MODU)
   Tüm veriler bu tarayıcıda tutulur: ayarlar/araçlar/talepler localStorage'da,
   panelden yüklenen fotoğraflar IndexedDB'de. Canlıya geçişte bu dosyadaki
   fonksiyonlar Supabase (veya Hostinger PHP) uçlarına bağlanır; sayfalar değişmez. */
window.Store = (function () {
  var K = { ayarlar: 'bilkar.ayarlar', araclar: 'bilkar.araclar', talepler: 'bilkar.talepler' };
  var seed = window.BILKAR_SEED || { ayarlar: {}, araclar: [] };
  function oku(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function yaz(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  function kopya(v) { return JSON.parse(JSON.stringify(v)); }

  function ayarlar() { return Object.assign({}, kopya(seed.ayarlar), oku(K.ayarlar) || {}); }
  function ayarlarKaydet(a) { yaz(K.ayarlar, a); }

  function araclar() { var v = oku(K.araclar); return Array.isArray(v) ? v : kopya(seed.araclar); }
  function arac(id) { return araclar().find(function (a) { return a.id === id; }) || null; }
  function aracKaydet(a) {
    var l = araclar(); var i = l.findIndex(function (x) { return x.id === a.id; });
    a.guncelleme = Date.now();
    if (i >= 0) l[i] = a; else { a.id = a.id || 'a' + Date.now().toString(36); a.olusturma = Date.now(); l.unshift(a); }
    yaz(K.araclar, l); return a;
  }
  function aracSil(id) { yaz(K.araclar, araclar().filter(function (a) { return a.id !== id; })); }
  function aracSirala(ids) { var l = araclar(); l.sort(function (a, b) { return ids.indexOf(a.id) - ids.indexOf(b.id); }); yaz(K.araclar, l); }
  function sifirla() { localStorage.removeItem(K.araclar); localStorage.removeItem(K.ayarlar); localStorage.removeItem(K.talepler); }

  function talepler() { return oku(K.talepler) || []; }
  function talepEkle(t) { var l = talepler(); t.id = 't' + Date.now().toString(36); t.tarih = Date.now(); t.durum = 'yeni'; l.unshift(t); yaz(K.talepler, l); return t; }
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

  function disaAktar() { return { surum: 1, tarih: new Date().toISOString(), ayarlar: ayarlar(), araclar: araclar(), talepler: talepler() }; }
  function iceAktar(o) { if (!o || !Array.isArray(o.araclar)) throw new Error('Geçersiz yedek dosyası'); yaz(K.araclar, o.araclar); if (o.ayarlar) yaz(K.ayarlar, o.ayarlar); if (o.talepler) yaz(K.talepler, o.talepler); }

  return { MOD: 'yerel', ayarlar: ayarlar, ayarlarKaydet: ayarlarKaydet, araclar: araclar, arac: arac, aracKaydet: aracKaydet, aracSil: aracSil, aracSirala: aracSirala, sifirla: sifirla,
    talepler: talepler, talepEkle: talepEkle, talepGuncelle: talepGuncelle, talepSil: talepSil,
    fotoKaydet: fotoKaydet, fotoSil: fotoSil, fotoUrl: fotoUrl, fotoSayisi: fotoSayisi, disaAktar: disaAktar, iceAktar: iceAktar };
})();
