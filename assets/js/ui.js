/* Bilkar Auto — ortak arayüz: üst bar, alt bar, footer, araç kartı, yardımcılar */
window.UI = (function () {
  var KOK = document.body.getAttribute('data-kok') || '';
  var A = Store.ayarlar();
  var I = {
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    saat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    araba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    kapat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    sol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    sag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    kalkan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
    takas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>',
    banka: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18L12 4 3 10zM5 10v8M9 10v8M15 10v8M19 10v8M3 18h18v2H3z"/></svg>',
    el: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 14l-3-3a2 2 0 0 1 3-3l3 3M14 11l2-2a2 2 0 0 1 3 3l-5 5a4 4 0 0 1-6 0l-4-4a2 2 0 0 1 3-3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4A22 22 0 0 0 14.3 4c-2.5 0-4.2 1.5-4.2 4.3v2.5H7.3V14h2.8v8z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    fotoYok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>'
  };
  function fiyat(n) { return n ? new Intl.NumberFormat('tr-TR').format(n) + ' ₺' : 'Fiyat için arayın'; }
  function km(n) { return (n === null || n === undefined || n === '') ? '—' : new Intl.NumberFormat('tr-TR').format(n) + ' km'; }
  function telNo(s) { var d = String(s || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '0') d = '90' + d.slice(1); if (d.length === 10) d = '90' + d; return d; }
  function telHref(s) { return 'tel:+' + telNo(s); }
  function waKisi(tel, mesaj) { return 'https://wa.me/' + telNo(tel) + (mesaj ? '?text=' + encodeURIComponent(mesaj) : ''); }
  function waHref(mesaj) { return waKisi(A.whatsapp || A.tel1, mesaj); }
  function haritaHref() { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(A.harita || (A.adres + ' ' + A.adres2)); }
  function kacis(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function baslik(a) { return [a.yil, a.marka, a.model].filter(Boolean).join(' '); }
  function kucukRef(ref) { var m = /^assets\/img\/araclar\/(\d+)\.jpg$/.exec(ref || ''); return m ? 'assets/img/araclar/' + m[1] + '-k.jpg' : ref; }
  function yol(ref) { return (ref && !/^(idb:|blob:|data:|https?:)/.test(ref)) ? KOK + ref : ref; }

  function logo(beyaz) {
    return '<a class="logo' + (beyaz ? ' beyaz' : '') + '" href="' + KOK + 'index.html" aria-label="' + kacis(A.firma) + '"><span class="ad">BİLKAR</span><span class="alt"><b>AUTO</b><span>' + kacis(A.slogan || "1971'den beri") + '</span></span></a>';
  }
  var sayfalar = [['araclar', 'araclar.html', 'Araçlar'], ['arac-sat', 'arac-sat.html', 'Aracınızı Satın'], ['hakkimizda', 'hakkimizda.html', 'Hakkımızda'], ['iletisim', 'iletisim.html', 'İletişim']];
  function ustbar(aktif) {
    var h = document.getElementById('ustbar'); if (!h) return;
    if (A.duyuru && !document.getElementById('duyuru')) { var dy = document.createElement('div'); dy.id = 'duyuru'; dy.className = 'duyuru'; dy.textContent = A.duyuru; h.parentNode.insertBefore(dy, h); }
    var links = sayfalar.map(function (s) { return '<a href="' + KOK + s[1] + '"' + (aktif === s[0] ? ' class="aktif"' : '') + '>' + s[2] + '</a>'; }).join('');
    h.className = 'ustbar';
    var y = kurulusYili();
    h.innerHTML = '<div class="ic"><div class="marka-alan"><button type="button" class="madalya" id="madalya" aria-label="' + y.yil + '. yıl madalyası, hizmet ve güven, 1971 – ' + y.simdi + '"></button>' + logo() + '</div><nav class="menu">' + links + '</nav><div class="ustbar-sag"><a class="btn btn-koyu btn-k" href="' + telHref(A.tel1) + '">' + I.tel + kacis(A.tel1) + '</a><button class="hamburger" aria-label="Menü" id="hamburger">' + I.menu + '</button></div></div>';
    var m = document.getElementById('mobil-menu');
    if (m) {
      m.innerHTML = '<a href="' + KOK + 'index.html">Ana Sayfa</a>' + links + '<a class="btn btn-ana" href="' + telHref(A.tel1) + '">' + I.tel + ' ' + kacis(A.tel1) + '</a><a class="btn btn-wa" href="' + waHref('Merhaba, araçlarınız hakkında bilgi almak istiyorum.') + '" target="_blank" rel="noopener">' + I.wa + ' WhatsApp ile yazın</a>';
      document.getElementById('hamburger').addEventListener('click', function () { var acik = m.classList.toggle('acik'); this.innerHTML = acik ? I.kapat : I.menu; document.body.style.overflow = acik ? 'hidden' : ''; });
    }
  }
  /* Üst bardaki dönen altın madalya; 3D dosyası sayfa açıldıktan sonra yüklenir */
  function madalya() {
    var m = document.getElementById('madalya'); if (!m || m.dataset.on) return;
    function kur() { if (!m.dataset.on && window.Bilkar3D) { m.dataset.on = 1; Bilkar3D.madalya(m, kurulusYili()); } }
    if (window.Bilkar3D) return kur();
    var s = document.createElement('script'); s.src = KOK + 'assets/js/bilkar-3d.js?v=4'; s.onload = kur; document.body.appendChild(s);
  }
  function altbar() {
    var n = document.getElementById('mbar'); if (!n) return;
    n.innerHTML = '<a href="' + telHref(A.tel1) + '" class="vurgu">' + I.tel + 'Ara</a><a href="' + waHref('Merhaba, araçlarınız hakkında bilgi almak istiyorum.') + '" target="_blank" rel="noopener">' + I.wa + 'WhatsApp</a><a href="' + KOK + 'araclar.html">' + I.araba + 'Araçlar</a>';
  }
  function whatsappYuzen() {
    if (document.getElementById('wa-yuzen')) return;
    var a = document.createElement('a'); a.id = 'wa-yuzen'; a.className = 'whatsapp-yuzen'; a.href = waHref('Merhaba, araçlarınız hakkında bilgi almak istiyorum.'); a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'WhatsApp'); a.innerHTML = I.wa; document.body.appendChild(a);
  }
  function footer() {
    var f = document.getElementById('footer'); if (!f) return;
    var sosyal = '';
    if (A.facebook) sosyal += '<li><a href="' + kacis(A.facebook) + '" target="_blank" rel="noopener">Facebook</a></li>';
    if (A.instagram) sosyal += '<li><a href="' + kacis(A.instagram) + '" target="_blank" rel="noopener">Instagram</a></li>';
    if (A.otonomi) sosyal += '<li><a href="' + kacis(A.otonomi) + '" target="_blank" rel="noopener">Otonomi mağazamız</a></li>';
    if (A.sahibinden) sosyal += '<li><a href="' + kacis(A.sahibinden) + '" target="_blank" rel="noopener">sahibinden.com</a></li>';
    f.innerHTML = '<div class="ic"><div class="footer-izgara"><div>' + logo(true) + '<p class="kucuk" style="margin-top:16px;max-width:36ch">' + kacis(A.kisaMetin) + '</p></div>' +
      '<div><h4>Site</h4><ul><li><a href="' + KOK + 'index.html">Ana Sayfa</a></li><li><a href="' + KOK + 'araclar.html">Araçlar</a></li><li><a href="' + KOK + 'arac-sat.html">Aracınızı Satın</a></li><li><a href="' + KOK + 'hakkimizda.html">Hakkımızda</a></li><li><a href="' + KOK + 'iletisim.html">İletişim</a></li></ul></div>' +
      '<div><h4>Bizi takip edin</h4><ul>' + (sosyal || '<li class="soluk">—</li>') + '</ul></div>' +
      '<div><h4>İletişim</h4><ul><li><a href="' + telHref(A.tel1) + '">' + kacis(A.tel1) + '</a></li>' + (A.tel2 ? '<li><a href="' + telHref(A.tel2) + '">' + kacis(A.tel2) + '</a></li>' : '') + (A.eposta ? '<li><a href="mailto:' + kacis(A.eposta) + '">' + kacis(A.eposta) + '</a></li>' : '') + '<li><a href="' + haritaHref() + '" target="_blank" rel="noopener">' + kacis(A.adres) + '<br>' + kacis(A.adres2) + '</a></li></ul></div></div>' +
      '<div class="footer-alt"><span>© ' + new Date().getFullYear() + ' ' + kacis(A.firma) + ' · ' + kacis(A.tescil) + '</span><span><a href="' + KOK + 'kvkk.html">KVKK Aydınlatma</a> · <a href="' + KOK + 'panel/">Yönetim</a></span></div></div>';
  }
  function aracKart(a) {
    var kapak = (a.fotolar && a.fotolar[0]) || '';
    var rozet = a.durum === 'satildi' ? '<span class="rozet">Satıldı</span>' : a.durum === 'rezerve' ? '<span class="rozet yesil">Rezerve</span>' : (a.one ? '<span class="rozet kirmizi">Öne çıkan</span>' : '');
    var foto = kapak ? '<img data-ref="' + kacis(kucukRef(kapak)) + '" alt="' + kacis(baslik(a)) + '" loading="lazy">' : '<div class="yok">' + I.fotoYok + '</div>';
    return '<a class="kart' + (a.durum === 'satildi' ? ' satildi' : '') + '" href="' + KOK + 'arac.html?id=' + encodeURIComponent(a.id) + '"><div class="foto">' + foto + rozet + '</div><div class="govde"><div class="marka">' + kacis(a.marka) + '</div><h3>' + kacis(baslik(a)) + (a.paket ? ' <span class="soluk" style="font-weight:500">' + kacis(a.paket) + '</span>' : '') + '</h3><div class="cipler"><span class="cip">' + kacis(a.yil) + '</span><span class="cip">' + km(a.km) + '</span><span class="cip">' + kacis(a.yakit) + '</span><span class="cip">' + kacis(a.vites) + '</span></div><div class="fiyat"><b>' + fiyat(a.fiyat) + '</b><span>İncele ›</span></div></div></a>';
  }
  function fotolariCoz(kok) {
    var imgs = (kok || document).querySelectorAll('img[data-ref]');
    Array.prototype.forEach.call(imgs, function (img) {
      var ref = img.getAttribute('data-ref'); img.removeAttribute('data-ref');
      Store.fotoUrl(ref).then(function (u) { if (u) img.src = yol(u); else img.closest('.foto') && (img.closest('.foto').innerHTML = '<div class="yok">' + I.fotoYok + '</div>'); });
    });
  }
  function gorunum() {
    var els = document.querySelectorAll('.gorunum'); if (!('IntersectionObserver' in window)) { Array.prototype.forEach.call(els, function (e) { e.classList.add('gel'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('gel'); io.unobserve(e.target); } }); }, { threshold: .12 });
    Array.prototype.forEach.call(els, function (e) { io.observe(e); });
    setTimeout(function () { Array.prototype.forEach.call(els, function (e) { e.classList.add('gel'); }); }, 1800);
  }
  /* Ekspertiz: araç şeması (sitede salt okunur, panelde dokunarak değişir) */
  var PARCALAR = [['on-tampon', 'Ön tampon'], ['kaput', 'Kaput'], ['tavan', 'Tavan'], ['bagaj', 'Bagaj'], ['arka-tampon', 'Arka tampon'],
    ['sol-on-camurluk', 'Sol ön çamurluk'], ['sol-on-kapi', 'Sol ön kapı'], ['sol-arka-kapi', 'Sol arka kapı'], ['sol-arka-camurluk', 'Sol arka çamurluk'],
    ['sag-on-camurluk', 'Sağ ön çamurluk'], ['sag-on-kapi', 'Sağ ön kapı'], ['sag-arka-kapi', 'Sağ arka kapı'], ['sag-arka-camurluk', 'Sağ arka çamurluk']];
  var PARCA_DURUM = [['', 'Belirtilmedi'], ['orijinal', 'Orijinal'], ['lokal', 'Lokal boyalı'], ['boyali', 'Boyalı'], ['degisen', 'Değişen']];
  var DONANIM = [
    ['Güvenlik', ['ABS', 'ESP', 'Yokuş kalkış desteği', 'Şerit takip', 'Kör nokta uyarısı', 'Isofix', 'Yan hava yastıkları']],
    ['Konfor', ['Klima', 'Otomatik klima', 'Hız sabitleyici', 'Adaptif hız sabitleyici', 'Isıtmalı koltuk', 'Deri koltuk', 'Anahtarsız giriş', 'Start/Stop', 'Elektrikli koltuk']],
    ['Multimedya', ['Dokunmatik ekran', 'Bluetooth', 'Apple CarPlay / Android Auto', 'Navigasyon', 'Geri görüş kamerası', 'Dijital gösterge']],
    ['Dış donanım', ['LED far', 'Sis farı', 'Alaşım jant', 'Cam tavan / Sunroof', 'Park sensörü', 'Katlanır ayna', 'Çeki demiri', 'LPG']]
  ];
  function durumAd(v) { return (PARCA_DURUM.find(function (d) { return d[0] === (v || ''); }) || PARCA_DURUM[0])[1]; }
  function ekspertizSema(eks, duzenle) {
    eks = eks || {}; var et = duzenle ? 'button' : 'div';
    return '<div class="sema">' + PARCALAR.map(function (p) { var d = eks[p[0]] || ''; return '<' + et + (duzenle ? ' type="button" data-is="parca" data-p="' + p[0] + '"' : '') + ' class="parca p-' + p[0] + ' d-' + (d || 'yok') + '"><b>' + p[1] + '</b><span>' + durumAd(d) + '</span></' + et + '>'; }).join('') + '</div>';
  }
  function ekspertizVar(a) { return !!a.eks && Object.keys(a.eks).some(function (p) { return a.eks[p]; }); }

  /* Form: talebi kaydeder ve hazır metinle WhatsApp'ı açar (site statik olduğu için mesaj firmaya bu yolla ulaşır) */
  function formGonder(form, talep, satirlar) {
    Store.talepEkle(talep);
    var href = waHref(satirlar.filter(Boolean).join('\n')); var b = form.querySelector('.bildirim');
    b.innerHTML = 'Mesajınız WhatsApp\'ta hazır; göndermeniz yeterli. Açılmadıysa <a href="' + kacis(href) + '" target="_blank" rel="noopener"><u>buraya dokunun</u></a>.';
    b.classList.add('goster'); form.reset(); window.open(href, '_blank', 'noopener');
  }
  function sayiAl(s) { return +String(s || '').replace(/\D/g, '') || 0; }
  function sayiBicim(s) { var n = String(s || '').replace(/\D/g, ''); return n ? new Intl.NumberFormat('tr-TR').format(+n) : ''; }
  document.addEventListener('input', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-sayi')) e.target.value = sayiBicim(e.target.value); });

  /* 1971'den beri kaçıncı yıl: 2027'de 56, sonra her yılbaşında kendiliğinden artar */
  function kurulusYili() { var s = Math.max(2027, new Date().getFullYear()); return { yil: s - 1971, simdi: s }; }
  function baslat(aktif) { ustbar(aktif); altbar(); footer(); whatsappYuzen(); gorunum(); if (!document.documentElement.classList.contains('acilista')) { if (document.readyState === 'complete') madalya(); else window.addEventListener('load', madalya); } }
  return { kurulusYili: kurulusYili, madalya: madalya, A: A, I: I, KOK: KOK, fiyat: fiyat, km: km, PARCALAR: PARCALAR, PARCA_DURUM: PARCA_DURUM, DONANIM: DONANIM, durumAd: durumAd, ekspertizSema: ekspertizSema, ekspertizVar: ekspertizVar, formGonder: formGonder, sayiAl: sayiAl, sayiBicim: sayiBicim, telNo: telNo, waKisi: waKisi, telHref: telHref, waHref: waHref, haritaHref: haritaHref, kacis: kacis, baslik: baslik, kucukRef: kucukRef, yol: yol, aracKart: aracKart, fotolariCoz: fotolariCoz, gorunum: gorunum, baslat: baslat, logo: logo };
})();
