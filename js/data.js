/* Money Mom: data di HP, antrean kirim, dan hitungan.
   Semua tampilan membaca data dari HP, jadi pindah halaman tidak menunggu internet. */
'use strict';
const Data = (() => {
  const NAMA_TABEL = ['Dompet', 'Kategori', 'Transaksi', 'PenjualanPulsa', 'Hutang', 'Pembayaran', 'Pengaturan'];
  const URL_API = (window.MM_CONFIG || {}).GAS_URL || '';
  let db = { rev: null, t: kosong() }, antrean = [], hitung = null;
  let keadaan = 'diam', sibuk = false, ulangi = false, percobaan = 0, pewaktu = 0, kode = '';
  const pendengar = { data: () => {}, status: () => {}, tolak: () => {}, versi: () => {} };

  function kosong() { const o = {}; NAMA_TABEL.forEach((n) => { o[n] = {}; }); return o; }

  /* ---------- IndexedDB ---------- */
  let janji;
  function idb() {
    if (!janji) janji = new Promise((ok, no) => {
      const r = indexedDB.open('money-mom', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
    });
    return janji;
  }
  async function baca(k) { const d = await idb(); return new Promise((ok, no) => { const r = d.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
  async function tulis(isi) {
    const d = await idb();
    return new Promise((ok, no) => {
      const x = d.transaction('kv', 'readwrite'), s = x.objectStore('kv');
      Object.keys(isi).forEach((k) => (isi[k] === undefined ? s.delete(k) : s.put(isi[k], k)));
      x.oncomplete = () => ok(); x.onerror = x.onabort = () => no(x.error);
    });
  }

  /* ---------- Kode pribadi ---------- */
  function ambilKode(teks) { const m = /(?:^|[#&?])k=([A-Za-z0-9]{16,64})/.exec(teks || '') || /^\s*([A-Za-z0-9]{32})\s*$/.exec(teks || ''); return m ? m[1] : ''; }
  function pasangKode(k) { kode = k; try { localStorage.setItem('mm_kode', k); } catch (e) { /* penyimpanan ditolak */ } }

  /* ---------- Komunikasi ---------- */
  async function panggil(action, isi) {
    const batal = new AbortController(), w = setTimeout(() => batal.abort(), 60000);
    try {
      const r = await fetch(URL_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action, kode }, isi)), signal: batal.signal });
      return await r.json();
    } finally { clearTimeout(w); }
  }
  function setKeadaan(k) { keadaan = k; pendengar.status({ keadaan, tunggu: antrean.length }); }

  function terapkan(simpan) {
    Object.keys(simpan).forEach((t) => simpan[t].forEach((b) => {
      const baru = Object.assign({}, db.t[t][b.id], b);
      if (baru.dihapus) delete db.t[t][b.id]; else db.t[t][b.id] = baru;
    }));
    hitung = null;
  }
  function pakaiServer(r) {
    const t = kosong();
    NAMA_TABEL.forEach((n) => (r.data[n] || []).forEach((b) => { t[n][b.id] = b; }));
    db = { rev: r.rev, t };
    antrean.forEach((m) => { if (m.simpan) terapkan(m.simpan); });   // yang belum terkirim tetap tampak
    hitung = null;
  }

  /* Satu jalur pengiriman: antrean dulu, lalu periksa data terbaru */
  async function sinkron() {
    if (!siap()) return;
    if (sibuk) { ulangi = true; return; }
    sibuk = true; clearTimeout(pewaktu);
    if (keadaan !== 'ok') setKeadaan('kirim');
    let berubah = false;
    try {
      do {
        ulangi = false;
        while (antrean.length) {
          setKeadaan('kirim');
          const a = antrean[0];
          if (a.tipe === 'foto') {
            const gambar = await baca('foto:' + a.foto);
            const r = gambar ? await panggil('foto', { id: a.foto, jenis: a.jenis, isi: gambar.split(',')[1] }) : { success: true };
            if (!r.success && r.code !== 'DATA') throw r;
            if (!r.success) pendengar.tolak(r.message);
            antrean = antrean.filter((x) => x.id !== a.id);
            await tulis({ antrean });
            continue;
          }
          const paket = [];
          for (const x of antrean) { if (x.tipe === 'foto' || paket.length >= 50) break; paket.push({ id: x.id, simpan: x.simpan }); }
          const r = await panggil('kirim', { mutasi: paket });
          if (!r.success) throw r;
          const selesai = new Set(paket.map((x) => x.id)), gagal = r.hasil.filter((h) => !h.ok);
          antrean = antrean.filter((x) => !selesai.has(x.id));
          db.rev = gagal.length || r.revLama !== db.rev ? null : r.rev;
          await tulis({ antrean, db });
          gagal.forEach((g) => pendengar.tolak(g.message));
        }
        const r = await panggil('muat', { rev: db.rev });
        if (!r.success) throw r;
        if ((r.versi || 1) < 2) pendengar.versi();
        if (!r.sama) { pakaiServer(r); await tulis({ db }); berubah = true; }
      } while (ulangi || antrean.length);
      percobaan = 0; setKeadaan('ok');
    } catch (e) {
      setKeadaan(e && e.code === 'KODE' ? 'kode' : navigator.onLine === false ? 'luring' : 'gagal');
      if (keadaan !== 'kode') pewaktu = setTimeout(sinkron, [4000, 10000, 30000, 60000][Math.min(percobaan++, 3)]);
    } finally {
      sibuk = false;
      if (berubah) pendengar.data();
    }
  }

  /* Dipakai setiap kali ada catatan baru. Selesai begitu aman tersimpan di HP. */
  async function simpan(isi, foto) {
    const id = buatId('u'), tambah = [], kv = {};
    if (foto) { kv['foto:' + foto.id] = foto.isi; tambah.push({ id: buatId('f'), tipe: 'foto', foto: foto.id, jenis: foto.jenis }); }
    tambah.push({ id, tipe: 'mutasi', simpan: isi });
    const lama = antrean;
    antrean = antrean.concat(tambah);
    terapkan(isi);
    try { await tulis(Object.assign(kv, { antrean, db })); }
    catch (e) { antrean = lama; throw new Error('Penyimpanan HP penuh atau ditolak. Catatan belum tersimpan.'); }
    pendengar.data();
    setTimeout(sinkron, 0);
    return id;
  }

  async function ambilFoto(id) {
    const ada = await baca('foto:' + id).catch(() => null);
    if (ada) return ada;
    const r = await panggil('ambilFoto', { id });
    if (!r.success) throw new Error(r.message);
    const isi = 'data:image/jpeg;base64,' + r.isi;
    tulis({ ['foto:' + id]: isi }).catch(() => {});
    return isi;
  }

  function buatId(awal) { const a = new Uint8Array(9); crypto.getRandomValues(a); return awal + Date.now().toString(36) + [...a].map((x) => (x % 36).toString(36)).join(''); }
  function siap() { return /^https?:\/\//.test(URL_API) && !!kode; }

  /* ---------- Hitungan, dibuat ulang hanya saat data berubah ---------- */
  function h() {
    if (hitung) return hitung;
    const tx = Object.values(db.t.Transaksi).sort((a, b) => (a.dibuat < b.dibuat ? 1 : a.dibuat > b.dibuat ? -1 : a.id < b.id ? 1 : -1));
    const saldo = {}, dibayar = {}, bulan = new Set();
    Object.values(db.t.Dompet).forEach((d) => { saldo[d.id] = d.saldo_awal; });
    tx.forEach((x) => { saldo[x.dompet_id] = (saldo[x.dompet_id] || 0) + (x.jenis === 'MASUK' ? x.nominal : -x.nominal); bulan.add(x.tanggal.slice(0, 7)); });
    Object.values(db.t.Pembayaran).forEach((b) => { dibayar[b.hutang_id] = (dibayar[b.hutang_id] || 0) + b.nominal; });
    hitung = { tx, saldo, dibayar, bulan: [...bulan].sort().reverse() };
    return hitung;
  }
  const urut = (t) => Object.values(db.t[t]).sort((a, b) => a.urutan - b.urutan);

  async function mulai() {
    let dariLink = ambilKode(location.hash), lama = '';
    try { lama = localStorage.getItem('mm_kode') || ''; } catch (e) { /* abaikan */ }
    if (dariLink) pasangKode(dariLink); else kode = lama;
    try {
      const [d, a] = await Promise.all([baca('db'), baca('antrean')]);
      if (d && d.t) db = d;
      if (Array.isArray(a)) antrean = a;
    } catch (e) { /* HP menolak penyimpanan: tetap jalan dari server */ }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    addEventListener('online', () => { percobaan = 0; sinkron(); });
    addEventListener('offline', () => setKeadaan('luring'));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { percobaan = 0; sinkron(); } });
  }

  return {
    mulai, sinkron, simpan, ambilFoto, buatId, ambilKode, pasangKode, siap, pendengar,
    get url() { return URL_API; }, get kode() { return kode; }, get keadaan() { return keadaan; }, get tunggu() { return antrean.length; },
    get ada() { return Object.keys(db.t.Dompet).length > 0; },
    tabel: (t) => db.t[t], h,
    atur: (k) => (db.t.Pengaturan[k] || {}).nilai || '',
    dompet: (semua) => urut('Dompet').filter((d) => semua || d.aktif),
    kategori: (jenis, semua) => urut('Kategori').filter((k) => k.jenis === jenis && (semua || k.aktif)),
    sisa: (id) => db.t.Hutang[id].total - (h().dibayar[id] || 0)
  };
})();
