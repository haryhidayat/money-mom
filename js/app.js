/* Money Mom: tampilan. Kelima halaman selalu siap di memori, pindah halaman hanya mengganti kelas CSS. */
'use strict';
(() => {
  const $ = (s, n) => (n || document).querySelector(s), $$ = (s, n) => [...(n || document).querySelectorAll(s)];
  const esc = (s) => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TEMA = { lavender: ['Lavender', '#F3EFFC', '#CFC3F5', '#6D55C4'], pink: ['Pink Peach', '#FFF1EE', '#FFCFC6', '#B4495F'], mint: ['Hijau Mint', '#EDF8F3', '#BFE6D5', '#2C7560'] };
  const IKON = {
    home: 'M3 11l9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5', jam: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', nota: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6', grafik: 'M5 20V11M12 20V4M19 20v-6',
    Belanja: 'M4 9h16l-1.5 11h-13zM8 9l4-6 4 6', Jajan: 'M6 8h12l-1.5 12h-9zM4.5 8h15M12 8l1.5-5H17', Pulsa: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
    Sedekah: 'M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z', Kendaraan: 'M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2.5M17 16v2.5', Kesehatan: 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z',
    Rejeki: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.9l-5.3 2.8 1.1-5.9-4.3-4.1 5.9-.8z', Gaji: 'M4 8h16v11H4zM4 8l11-4v4M15.5 13.5h.5', Reward: 'M8 4h8v6a4 4 0 0 1-8 0zM8 6H5c0 3 1 4 3 4M16 6h3c0 3-1 4-3 4M12 14v5M8.5 20h7',
    Hadiah: 'M4 9h16v4H4zM5.5 13v7h13v-7M12 9v11M12 9C8 9 7 4 10 4c1.5 0 2 2 2 5 0-3 .5-5 2-5 3 0 2 5-2 5', pindah: 'M4 8h15l-3-3M20 16H5l3 3', masuk: 'M12 4v12M7 11l5 5 5-5M5 20h14', keluar: 'M12 16V4M7 9l5-5 5 5M5 20h14',
    lain: 'M6 12h.1M12 12h.1M18 12h.1', unduh: 'M12 4v11M7 10.5l5 5 5-5M5 20h14', kembali: 'M15 5l-7 7 7 7', mata: 'M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z', gembok: 'M7.5 11V8a4.5 4.5 0 0 1 9 0v3M5.5 11h13v9.5h-13zM12 14.5v2.5', hapusAngka: 'M9 5h11v14H9l-6-7zM12.5 9.5l5 5M17.5 9.5l-5 5', kamera: 'M4 8h4l1.5-3h5L16 8h4v11H4zM12 10a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6z', cek: 'M5 12.5l4.5 4.5L19 7.5', tukar: 'M8 4v14l-3-3M16 20V6l3 3', tambah: 'M12 5v14M5 12h14', cari: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.2 16.2L20.5 20.5', silang: 'M6 6l12 12M18 6L6 18', pensil: 'M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19zM13.5 7l3.5 3.5', imbang: 'M12 4v16M7 20h10M5 7h14M5 7l-2.500 6h5zM19 7l-2.500 6h5z',
    Makan: 'M8 3v18M5 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2 0-3-2-3-5.5S15.5 3 17 3z', Rumah: 'M3 11l9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5', Listrik: 'M13 3L5 14h6l-1 7 8-11h-6z', Air: 'M12 3.5s6 6.3 6 10.500a6 6 0 0 1-12 0c0-4.200 6-10.500 6-10.500z', Internet: 'M3.5 10a12 12 0 0 1 17 0M6.5 13.2a8 8 0 0 1 11 0M9.5 16.4a3.8 3.8 0 0 1 5 0M12 19.5h.1',
    Anak: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8.5 10h.1M15.5 10h.1M8 14c1 1.7 2.4 2.5 4 2.5s3-.8 4-2.5', Sekolah: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14', Baju: 'M8 4L3 7.5l2 4 2-1V20h10v-9.5l2 1 2-4L16 4c-.5 1.5-2 2.5-4 2.5S8.5 5.500 8 4z', Koin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM14.5 9c-.5-1-1.4-1.5-2.5-1.5-3.5 0-3.5 4.5 0 4.5s3.5 4.5 0 4.5c-1.1 0-2-.5-2.5-1.5M12 5.8v1.7M12 16.5v1.7',
    Toko: 'M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M10 20v-6h4v6', Kerja: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', Bank: 'M3.5 9.5L12 4l8.5 5.500zM6 10v7M10 10v7M14 10v7M18 10v7M4 20h16', Liburan: 'M12 4a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8zM12 12v7a2 2 0 0 0 4 0M12 3v1'
  };
  const PILIH_IKON = ['Belanja', 'Jajan', 'Makan', 'Pulsa', 'Internet', 'Listrik', 'Air', 'Rumah', 'Kendaraan', 'Kesehatan', 'Anak', 'Sekolah', 'Baju', 'Sedekah', 'Hadiah', 'Liburan', 'Gaji', 'Koin', 'Rejeki', 'Reward', 'Toko', 'Kerja', 'Bank', 'lain'];
  const PILIH_WARNA = [['#8B74DB', 'Ungu'], ['#EE8AA3', 'Pink'], ['#F2B84B', 'Kuning'], ['#F0935A', 'Oranye'], ['#84B96B', 'Hijau'], ['#4FB3A9', 'Toska'], ['#62A5E3', 'Biru'], ['#7C8FD6', 'Nila'], ['#D98CC0', 'Magenta'], ['#C99A6B', 'Cokelat']];
  const WARNA = { Belanja: '#8B74DB', Jajan: '#EE8AA3', Pulsa: '#F2B84B', Sedekah: '#84B96B', Kendaraan: '#62A5E3', Kesehatan: '#F0935A', Rejeki: '#F2B84B', Gaji: '#8B74DB', Reward: '#62A5E3', Hadiah: '#EE8AA3' };
  const EKSTRA = ['#4FB3A9', '#B98AD8', '#C99A6B', '#7C8FD6', '#D98CC0', '#9AAF4E'];
  const ORANG = { MOMI: ['Momi', '#FFD3DC'], II: ['ii', '#CFE4FA'], PELANGGAN: ['Pelanggan', '#FFE7B0'] };
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const TAB = ['beranda', 'baru', 'hutang', 'laporan', 'profil'];

  const ikon = (d, u) => `<svg width="${u || 24}" height="${u || 24}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[d] || IKON.lain}"/></svg>`;
  const ubin = (d, w, k) => `<span class="ubin ${k || ''}" style="background:${w}">${ikon(d, k === 'besar' ? 28 : 23)}</span>`;
  const huruf = (n, w) => `<span class="ubin huruf" style="background:${w}">${n === 'ii' ? 'ii' : esc((n.replace(/^(bu|pak|mbak|mas|bang|teh|kang)\s+/i, '')[0] || '?').toUpperCase())}</span>`;
  const titik = (n) => String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const rp = (n) => (n < 0 ? '-' : '') + 'Rp' + titik(n);
  const angka = (s) => Number(String(s || '').replace(/\D/g, '').slice(0, 10));
  const dua = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
  const hariIni = () => iso(new Date());
  const tgl = (s) => { const a = s.split('-'); return `${+a[2]} ${BLN[+a[1] - 1]}` + (a[0] === hariIni().slice(0, 4) ? '' : ' ' + a[0]); };
  const namaBulan = (b) => (b === 'semua' ? 'Semua' : `${BLN[+b.slice(5) - 1]} ${b.slice(0, 4)}`);
  const jumlah = (xs, f) => xs.reduce((a, x) => a + f(x), 0);

  /* ---------- Keadaan layar ---------- */
  let V = { tab: 'beranda', lap: null, d: 0 };
  const P = { dompet: '', jenis: 'KELUAR', bulan: hariIni().slice(0, 7), tabHutang: 'belum', orang: null, centang: new Set(), grupBuka: new Set(), banyak: 60, sub: 'uang', cari: { baru: '', laporan: '' } };
  let F = null, R = null, K = null, S = null, sukses = null, kotor = new Set(TAB), bekerja = false, fotoProfil = '', fotoProfilId = '';
  const namaKat = (id) => (Data.tabel('Kategori')[id] || {}).nama || '';
  const namaDompet = (id) => (Data.tabel('Dompet')[id] || {}).nama || '';
  const warnaKat = (n) => { if (WARNA[n]) return WARNA[n]; let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; return EKSTRA[h % EKSTRA.length]; };
  const rupa = (k) => (k ? { nama: k.nama, ikon: IKON[k.ikon] ? k.ikon : IKON[k.nama] && PILIH_IKON.includes(k.nama) ? k.nama : 'lain', warna: /^#[0-9A-Fa-f]{6}$/.test(k.warna) ? k.warna : warnaKat(k.nama) } : { nama: 'Lainnya', ikon: 'lain', warna: '#7C8FD6' });
  const rupaId = (id) => rupa(Data.tabel('Kategori')[id]);
  const tema = () => (TEMA[Data.atur('tema')] ? Data.atur('tema') : 'lavender');
  const avatar = (t) => `img/${(t || Data.atur('avatar')) === 'hijab' ? 'hijab' : 'momi'}_${tema()}.webp`;
  const potret = () => (fotoProfil && Data.atur('foto_profil') ? `<img class="potret asli" src="${fotoProfil}" alt="Foto profil">` : `<img class="potret" src="${avatar()}" alt="Avatar" width="512" height="512">`);

  function pasangTema() {
    const n = tema();
    document.documentElement.dataset.tema = n;
    $('meta[name=theme-color]').content = TEMA[n][1];
    try { localStorage.setItem('mm_tema', n); } catch (e) { /* abaikan */ }
  }

  /* ---------- Bagian yang dipakai berulang ---------- */
  const tombolPilih = (aksi, nilai, label, on, kelas) => `<button type="button" class="${kelas}" data-aksi="${aksi}" data-nilai="${esc(nilai)}" aria-pressed="${!!on}">${esc(label)}</button>`;
  function dompetAktif() { const ds = Data.dompet(); if (!ds.some((d) => d.id === P.dompet)) P.dompet = ds[0] ? ds[0].id : ''; return P.dompet; }
  const produk = (p) => p.produk || 'j_pulsa';
  const namaProduk = (p) => namaKat(produk(p)) || 'Pulsa';
  function pilihBulan() {
    const b = [...new Set([hariIni().slice(0, 7), P.bulan].concat(Data.h().bulan))].filter((x) => x !== 'semua').sort().reverse().concat('semua');
    return `<select class="pilih-bulan" data-ubah="bulan" aria-label="Pilih bulan">${b.map((x) => `<option value="${x}"${x === P.bulan ? ' selected' : ''}>${namaBulan(x)}</option>`).join('')}</select>`;
  }
  const hias = (n, k) => `<img class="hias ${k || n}" src="img/hias-${n}.webp" alt="" aria-hidden="true" draggable="false">`;
  /* Saldo Tabungan disembunyikan; dibuka dengan PIN 4 angka. Ini tirai dari orang yang ikut melihat layar, bukan enkripsi. */
  let terbuka = false, tutupNanti = 0, vServer = 0, Q = null, salahPin = 0, jedaPin = 0;
  const pinSaldo = () => Data.atur('pin_saldo');
  const dompetRahasia = (id) => { const d = Data.tabel('Dompet')[id]; return !!d && (d.id === 'tabungan' || /^tabungan$/i.test(String(d.nama).trim())); };
  const tersembunyi = (id) => dompetRahasia(id) && pinSaldo() !== 'mati' && !terbuka;
  const saldoRp = (id) => (tersembunyi(id) ? 'Rp •••••' : rp(Data.h().saldo[id] || 0));
  const tombolIntip = (id) => (dompetRahasia(id) && pinSaldo() !== 'mati' ? `<button type="button" class="intip" data-aksi="intip" aria-label="${terbuka ? 'Sembunyikan saldo' : 'Lihat saldo dengan PIN'}">${ikon(terbuka ? 'mata' : 'gembok', 20)}</button>` : '');
  function kartuDompet(sesuai) {
    const id = dompetAktif();
    return `<div class="kartu dompet"><div class="geser">${Data.dompet().map((d) => tombolPilih('dompet', d.id, d.nama, d.id === id, 'tab')).join('')}</div>
      <div class="antara saldo"><span class="redup">Saldo ${esc(namaDompet(id))}</span><b>${saldoRp(id)}</b>${tombolIntip(id)}${sesuai ? `<button type="button" class="sesuai" data-aksi="buka" data-nilai="sesuai">Sesuaikan</button>` : ''}</div></div>`;
  }
  const diBulan = (x) => P.bulan === 'semua' || x.tanggal.startsWith(P.bulan);
  function rekap(jenis, txs) {
    const per = {};
    txs.forEach((x) => { if (x.jenis === jenis && x.kategori_id) per[x.kategori_id] = (per[x.kategori_id] || 0) + x.nominal; });
    const total = jumlah(Object.values(per), (n) => n);
    return { total, isi: Object.keys(per).map((n) => ({ nama: rupaId(n).nama, warna: rupaId(n).warna, n: per[n], p: Math.round(per[n] / total * 100) })).sort((a, b) => b.n - a.n) };
  }
  function kartuStatistik() {
    const id = dompetAktif(), r = rekap(P.jenis, Data.h().tx.filter((x) => x.dompet_id === id && diBulan(x)));
    let pos = 0;
    const iris = r.isi.map((k) => { const a = pos, b = pos + k.n / r.total * 360, g = r.isi.length > 1 ? Math.min(2.4, (b - a) / 3) : 0; pos = b; return `${k.warna} ${a}deg ${b - g}deg,#fff ${b - g}deg ${b}deg`; });
    return `<div class="kartu statistik"><div class="antara">
      <div class="seg">${tombolPilih('jenis', 'KELUAR', 'Keluar', P.jenis === 'KELUAR', '')}${tombolPilih('jenis', 'MASUK', 'Masuk', P.jenis === 'MASUK', '')}</div>
      ${pilihBulan()}</div>
      <div class="dua-sisi"><div class="donat" role="img" aria-label="Diagram per kategori: ${esc(r.isi.map((k) => `${k.nama} ${k.p}%`).join(', ') || 'belum ada data')}" style="background:${r.total ? `conic-gradient(${iris.join(',')})` : 'var(--latar)'}">
      <div><span>${P.jenis === 'KELUAR' ? 'Pengeluaran' : 'Pemasukan'}</span><b>${rp(r.total)}</b></div></div>
      <div class="kats-daftar">${r.isi.map((k) => `<div class="baris-kat"><i style="background:${k.warna}"></i><span>${esc(k.nama)}</span><b>${rp(k.n)}</b><small>${k.p || '<1'}%</small></div>`).join('') || `<p class="kosong">Belum ada catatan ${P.bulan === 'semua' ? 'di dompet ini' : 'di bulan ini'}.</p>`}</div></div></div>`;
  }
  function info(x) {
    const pindah = x.sumber === 'PINDAH', ssi = x.sumber === 'PENYESUAIAN', b = x.sumber === 'BAYAR_HUTANG' ? Data.tabel('Pembayaran')[x.ref_id] : null, hb = b && Data.tabel('Hutang')[b.hutang_id], kat = namaKat(x.kategori_id);
    const ht = x.jenis === 'KELUAR' && Data.tabel('Hutang')[x.ref_id], pj = x.sumber === 'PULSA' && Data.tabel('PenjualanPulsa')[x.ref_id];
    const pb = pj || (hb && Data.tabel('PenjualanPulsa')[hb.id]), rp1 = pb ? rupaId(produk(pb)) : kat ? rupaId(x.kategori_id) : null;
    return {
      judul: hb ? hb.nama + (pb ? ' bayar ' + namaProduk(pb) : ' bayar hutang') : pj ? (x.jenis === 'KELUAR' ? namaProduk(pj) + ' ' + pj.pelanggan : pj.pelanggan + ' bayar ' + namaProduk(pj)) : x.catatan || (ssi ? 'Sesuaikan saldo' : kat), jenis: ssi ? 'Penyesuaian saldo' : pindah ? 'Pindah uang' : kat || 'Bayar hutang',
      tanda: ht ? (ht.tipe === 'PELANGGAN' ? 'Dihutang' : 'Hutang ' + ORANG[ht.tipe][0]) + (Data.sisa(ht.id) > 0 ? '' : ', lunas') : '', pj,
      warna: pindah || ssi ? '#7C8FD6' : rp1 ? rp1.warna : '#4FB3A9', ikon: ssi ? 'imbang' : pindah ? 'pindah' : rp1 ? rp1.ikon : 'nota'
    };
  }
  /* ---------- Pencarian: indeks dibuat sekali, dipakai sampai data berubah ---------- */
  let indeks = { h: null, m: null };
  const rata = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  function cocok(txs, kata) {
    const h = Data.h();
    if (indeks.h !== h) {
      const m = new Map();
      h.tx.forEach((x) => { const i = info(x); m.set(x.id, rata([i.judul, i.jenis, i.tanda, x.catatan, namaDompet(x.dompet_id), x.jenis === 'MASUK' ? 'masuk' : 'keluar', tgl(x.tanggal), x.tanggal.slice(0, 4), x.nominal].join(' '))); });
      indeks = { h, m };
    }
    // Semua kata harus ada. Titik ribuan boleh ditulis: 25.000 sama dengan 25000
    const k = rata(kata).split(/\s+/).filter(Boolean).map((w) => (/^(rp)?[\d.]+$/.test(w) ? w.replace(/rp|\./g, '') : w));
    return txs.filter((x) => k.every((w) => indeks.m.get(x.id).includes(w)));
  }
  const kotakCari = (t, label) => `<div class="cari" role="search">${ikon('cari', 20)}<input type="text" inputmode="search" enterkeyhint="search" data-cari="${t}" value="${esc(P.cari[t])}" placeholder="${label}" aria-label="${label}" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" data-aksi="hapusCari" data-nilai="${t}" aria-label="Hapus pencarian"${P.cari[t] ? '' : ' hidden'}>${ikon('silang', 18)}</button></div>`;
  function hasil(xs, t) {
    const j = (a) => jumlah(xs.filter((x) => x.jenis === a && x.kategori_id), (x) => x.nominal), m = j('MASUK'), k = j('KELUAR');
    return xs.length ? `<p class="hasil" role="status"><b>${xs.length} ditemukan</b>${k ? `<span>Keluar ${rp(k)}</span>` : ''}${m ? `<span>Masuk ${rp(m)}</span>` : ''}</p><div class="kartu daftar">${xs.slice(0, P.banyak).map((x) => baris(x, t === 'baru' ? 'cari' : '')).join('')}</div>${lagi(xs.length)}` : `<div class="kartu kosong" role="status">Tidak ada yang cocok dengan "${esc(P.cari[t])}"${t === 'laporan' ? ` di ${esc(namaDompet(P.dompet))}, ${namaBulan(P.bulan)}` : ''}.</div>`;
  }
  const DAFTAR = {
    baru() {
      const semua = Data.h().tx.filter((x) => !(x.sumber === 'PINDAH' && x.jenis === 'MASUK'));
      if (P.cari.baru.trim()) return hasil(cocok(semua, P.cari.baru).sort((a, b) => (a.tanggal < b.tanggal ? 1 : a.tanggal > b.tanggal ? -1 : 0)), 'baru');
      const g = new Map(), kini = hariIni(), k = new Date(); k.setDate(k.getDate() - 1);
      semua.slice(0, 30).forEach((x) => { const h = iso(new Date(x.dibuat)); if (!g.has(h)) g.set(h, []); g.get(h).push(x); });
      return [...g].map(([h, xs]) => `<div class="grup"><h2>${h === kini ? 'Hari ini' : h === iso(k) ? 'Kemarin' : tgl(h)}</h2><div class="kartu daftar">${xs.map((x) => baris(x, true)).join('')}</div></div>`).join('') || '<div class="kartu kosong">Belum ada catatan. Tekan tombol + untuk mulai mencatat.</div>';
    },
    laporan() {
      const tx = laporan().tx;
      if (P.cari.laporan.trim()) return hasil(cocok(tx, P.cari.laporan), 'laporan');
      return tx.length ? `<div class="kartu daftar">${tx.slice(0, P.banyak).map((x) => baris(x)).join('')}</div>${lagi(tx.length)}` : '<div class="kartu kosong">Belum ada transaksi.</div>';
    }
  };
  function baris(x, ringkas) {
    const i = info(x), pindah = x.sumber === 'PINDAH';
    return `<button type="button" class="baris" data-aksi="rinci" data-nilai="${x.id}">${ubin(i.ikon, i.warna)}<span class="isi"><b class="satu">${esc(i.judul)}</b><small>${esc(ringkas === 'cari' ? `${tgl(x.tanggal)}, ${i.jenis}${pindah ? '' : ', ' + namaDompet(x.dompet_id)}` : ringkas ? `${i.jenis}${pindah ? '' : ', ' + namaDompet(x.dompet_id)}` : `${tgl(x.tanggal)}, ${i.jenis}`)}</small></span>
      <span class="kanan"><b class="${x.jenis === 'MASUK' && !(pindah && ringkas) ? 'hijau' : ''}">${pindah && ringkas ? '' : x.jenis === 'MASUK' ? '+' : '-'}${rp(x.nominal)}</b>${i.tanda ? `<em class="tanda">${esc(i.tanda)}</em>` : ''}</span></button>`;
  }

  /* ---------- Lima halaman ---------- */
  const HAL = {
    beranda() {
      const j = new Date().getHours(), s = j < 4 || j >= 18 ? 'malam' : j < 11 ? 'pagi' : j < 15 ? 'siang' : 'sore';
      const kini = hariIni(), n = Data.h().tx.filter((x) => iso(new Date(x.dibuat)) === kini && !(x.sumber === 'PINDAH' && x.jenis === 'MASUK')).length;
      return `<div class="spanduk">${hias('not1', 'not-a')}${hias('not2', 'not-b')}${hias('tanaman')}<button type="button" class="foto-spanduk" data-aksi="tab" data-nilai="profil" aria-label="Buka profil">${potret()}</button>
        <div><span>Selamat ${s},</span><h1 class="satu">${esc(Data.atur('nama') || 'Momi')}!</h1><span>Yuk, lihat uang kita.</span></div></div>${kartuDompet(true)}${kartuStatistik()}
        <div class="ajak">${hias('bintang')}<div class="isi"><b>${n ? `Hebat, ${n} catatan hari ini!` : 'Belum ada catatan hari ini'}</b><span>${n ? 'Ada yang belum dicatat?' : 'Yuk, catat sebelum lupa.'}</span></div><button type="button" data-aksi="pilih">Catat</button></div>`;
    },
    baru: () => `<h1 class="judul">Baru Saja</h1>${kotakCari('baru', 'Cari semua catatan')}<div class="isi-daftar">${DAFTAR.baru()}</div>`,
    hutang() {
      const semua = Object.values(Data.tabel('Hutang')).sort((a, b) => (a.tanggal < b.tanggal ? 1 : a.tanggal > b.tanggal ? -1 : 0)), belum = semua.filter((h) => Data.sisa(h.id) > 0);
      P.centang.forEach((id) => { if (!belum.some((h) => h.id === id)) P.centang.delete(id); });
      const pilih = belum.filter((h) => P.centang.has(h.id)), kelompok = Object.keys(ORANG).filter((k) => !P.orang || P.orang === k).map((k) => [k, belum.filter((h) => h.tipe === k)]).filter((x) => x[1].length);
      const kel = Object.keys(ORANG).map((k) => { const xs = belum.filter((h) => h.tipe === k); return `<button type="button" class="orang" data-aksi="orang" data-nilai="${k}" aria-pressed="${P.orang === k}" style="background:${ORANG[k][1]}"><span>${ORANG[k][0]}</span><b>${rp(jumlah(xs, (h) => Data.sisa(h.id)))}</b><small>${xs.length ? xs.length + ' catatan' : 'Lunas'}</small></button>`; }).join('');
      let isi;
      if (P.tabHutang === 'belum') {
        isi = (pilih.length ? `<div class="kartu pilihan"><span class="isi"><small>${pilih.length} hutang dipilih</small><b>${rp(jumlah(pilih, (h) => Data.sisa(h.id)))}</b></span><button type="button" class="aksi" data-aksi="bayarBanyak">Bayar sekaligus</button></div>` : '') +
          (kelompok.map(([k, xs]) => `<section class="kel${k === 'PELANGGAN' ? ' kel-p' : kelompok.filter((x) => x[0] !== 'PELANGGAN').length < 2 ? ' penuh' : ''}"><div class="kel-h"><h2>${k === 'PELANGGAN' ? 'Hutang pelanggan' : 'Hutang ' + ORANG[k][0]}</h2><span>${rp(jumlah(xs, (h) => Data.sisa(h.id)))}</span></div>` + susunHutang(xs).map((h) => { if (h.grup) return kartuGrup(h); const s = Data.sisa(h.id), d = h.total - s; return `<div class="kartu hutang"><div class="atas"><button type="button" class="centang" data-aksi="centang" data-nilai="${h.id}" aria-pressed="${P.centang.has(h.id)}" aria-label="Pilih hutang ${esc(h.nama)} ${rp(s)}"><i>${ikon('cek', 16)}</i></button>${huruf(h.nama, ORANG[h.tipe][1])}<span class="isi"><b class="satu">${esc(h.nama)}</b><small class="satu">${esc(h.catatan)}, ${tgl(h.tanggal)}</small></span><button type="button" class="aksi" data-aksi="bayar" data-nilai="${h.id}">Bayar</button></div><div class="ukur"><i style="transform:scaleX(${d / h.total})"></i></div><div class="antara kecil"><span class="redup">Dibayar ${rp(d)} dari ${rp(h.total)}</span><b>Sisa ${rp(s)}</b></div></div>`; }).join('') + '</section>').join('') ||
          `<div class="kartu kosong">${semua.length ? (P.orang ? `Hutang ${ORANG[P.orang][0]} sudah lunas.` : 'Semua hutang sudah lunas.') : 'Belum ada hutang yang dicatat.'}</div>`);
      } else {
        const rw = Object.values(Data.tabel('Pembayaran')).map((b) => ({ b, h: Data.tabel('Hutang')[b.hutang_id] })).filter((x) => x.h && (!P.orang || x.h.tipe === P.orang)).sort((a, c) => (a.b.tanggal < c.b.tanggal ? 1 : a.b.tanggal > c.b.tanggal ? -1 : a.b.id < c.b.id ? 1 : -1));
        isi = rw.length ? `<div class="kartu daftar">${rw.slice(0, P.banyak).map(({ b, h }) => `<button type="button" class="baris" data-aksi="rinci" data-nilai="${b.id}t">${huruf(h.nama, ORANG[h.tipe][1])}<span class="isi"><b class="satu">${esc(h.nama)}</b><small>Bayar ${tgl(b.tanggal)} ke ${esc(namaDompet(b.dompet_id))}</small></span><span class="kanan"><b>${rp(b.nominal)}</b><small>${Data.sisa(h.id) > 0 ? 'Sisa ' + rp(Data.sisa(h.id)) : 'Lunas'}</small></span></button>`).join('')}</div>${lagi(rw.length)}` : '<div class="kartu kosong">Belum ada pembayaran.</div>';
      }
      return `<h1 class="judul">Hutang</h1><div class="total-hutang"><div><span>Belum dibayar</span><b>${rp(jumlah(belum, (h) => Data.sisa(h.id)))}</b></div><span class="ubin besar" style="background:var(--aksi)">${ikon('nota', 28)}</span></div>
        <div class="tiga">${kel}</div><div class="seg lebar">${tombolPilih('tabHutang', 'belum', 'Belum Bayar', P.tabHutang === 'belum', '')}${tombolPilih('tabHutang', 'riwayat', 'Riwayat Bayar', P.tabHutang !== 'belum', '')}</div>${isi}`;
    },
    laporan() {
      const atas = `<div class="antara"><h1 class="judul">Laporan</h1><button type="button" class="aksi ikon-teks" data-aksi="pdf">${ikon('unduh', 18)}Unduh PDF</button></div><div class="seg lebar">${tombolPilih('sub', 'uang', 'Keuangan', P.sub === 'uang', '')}${tombolPilih('sub', 'jual', 'Penjualan', P.sub === 'jual', '')}</div>`;
      if (P.sub === 'jual') return atas + halamanJual();
      const l = laporan();
      return `${atas}<div class="bagian">${kartuDompet()}
        <div class="kartu ringkas">${l.ringkas.map((r) => `<div class="antara"><span class="redup">${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div></div>${kartuStatistik()}
        <h2 class="subjudul">Transaksi ${esc(namaDompet(P.dompet))}, ${namaBulan(P.bulan)}</h2>${kotakCari('laporan', 'Cari transaksi')}<div class="isi-daftar">${DAFTAR.laporan()}</div>`;
    },
    profil() {
      const av = Data.atur('foto_profil') ? '' : Data.atur('avatar') || 'cepol', tm = tema(), kat = (j) => `<div class="atur-kat">${Data.kategori(j, true).map((k) => `<button type="button" class="${k.aktif ? '' : 'mati'}" data-aksi="kelola" data-tabel="Kategori" data-nilai="${k.id}" aria-label="Ubah kategori ${esc(k.nama)}">${ubin(rupa(k).ikon, rupa(k).warna, 'kecil')}<span class="isi"><span>${esc(k.nama)}</span>${k.aktif ? '' : '<small>nonaktif</small>'}</span>${ikon('pensil', 15)}</button>`).join('')}</div><button type="button" class="kecil-aksi" data-aksi="kelola" data-tabel="Kategori" data-jenis="${j}">+ Tambah kategori</button>`;
      return `<h1 class="judul">Profil</h1><div class="profil"><div class="bundar">${potret()}</div><div class="isi"><label>Nama panggilan<input type="text" maxlength="14" data-ubah="nama" value="${esc(Data.atur('nama') || 'Momi')}" autocomplete="off"></label><label class="aksi berkas">Ganti foto<input type="file" accept="image/*" data-ubah="fotoProfil"></label></div></div>
        <div class="kartu blok"><h2>Avatar</h2><div class="dua">${[['cepol', 'Momi'], ['hijab', 'Hijab']].map((a) => `<button type="button" class="pilih-avatar" data-aksi="avatar" data-nilai="${a[0]}" aria-pressed="${av === a[0]}"><img src="${avatar(a[0])}" alt="" width="62" height="62">${a[1]}</button>`).join('')}</div></div>
        <div class="kartu blok"><h2>Warna aplikasi</h2><div class="tiga">${Object.keys(TEMA).map((k) => `<button type="button" class="pilih-tema" data-aksi="tema" data-nilai="${k}" aria-pressed="${tm === k}" style="background:${TEMA[k][1]};--ini:${TEMA[k][3]}"><span><i style="background:${TEMA[k][2]}"></i><i style="background:${TEMA[k][3]}"></i></span>${TEMA[k][0]}</button>`).join('')}</div></div>
        <div class="kartu blok"><h2>Dompet</h2>${Data.dompet(true).map((d) => `<button type="button" class="baris-dompet${d.aktif ? '' : ' mati'}" data-aksi="kelola" data-tabel="Dompet" data-nilai="${d.id}"><span>${esc(d.nama)}${d.aktif ? '' : ' (nonaktif)'}</span><b>${saldoRp(d.id)}</b></button>`).join('')}<button type="button" class="kecil-aksi" data-aksi="kelola" data-tabel="Dompet">+ Tambah dompet</button> <button type="button" class="kecil-aksi" data-aksi="buka" data-nilai="sesuai">Sesuaikan saldo</button></div>
        <div class="kartu blok kunci-saldo"><h2>Kunci saldo Tabungan</h2><p class="redup">${pinSaldo() === 'mati' ? 'Mati. Saldo Tabungan selalu terlihat.' : pinSaldo() ? 'Nyala. Saldo Tabungan tertutup sampai PIN dimasukkan, lalu tertutup lagi setelah 3 menit atau saat aplikasi ditinggal.' : 'PIN belum dibuat. Saldo Tabungan tertutup sampai PIN dibuat.'}</p>
        ${pinSaldo() && pinSaldo() !== 'mati' ? `<div class="dua"><button type="button" class="kedua" data-aksi="pinMulai" data-nilai="lama">Ganti PIN</button><button type="button" class="kedua" data-aksi="pinMulai" data-nilai="matikan">Matikan kunci</button></div><button type="button" class="kecil-aksi" data-aksi="pinMulai" data-nilai="lupa">Lupa PIN?</button>` : `<button type="button" class="kecil-aksi" data-aksi="pinMulai" data-nilai="buat">${pinSaldo() === 'mati' ? 'Nyalakan dengan PIN baru' : 'Buat PIN'}</button>`}</div>
        <div class="kartu blok"><h2>Kategori pengeluaran</h2>${kat('KELUAR')}</div><div class="kartu blok"><h2>Kategori pemasukan</h2>${kat('MASUK')}</div><div class="kartu blok"><h2>Kategori penjualan</h2>${kat('PENJUALAN')}</div>
        <div class="kartu blok"><h2>Simpanan data</h2><p class="redup" id="info-data">${infoData()}</p><button type="button" class="kecil-aksi" data-aksi="sinkron">Periksa sekarang</button></div>`;
    }
  };
  /* ---------- Statistik penjualan. Untung dihitung pada bulan penjualan, juga bila belum dibayar ---------- */
  const kunciOrang = (p) => p.pelanggan.trim().toLowerCase();
  const belumBayar = (p) => (Data.tabel('Hutang')[p.id] ? Data.sisa(p.id) : 0);
  const hitungJual = (ps) => ({ n: ps.length, jual: jumlah(ps, (p) => p.harga_jual), modal: jumlah(ps, (p) => p.modal), untung: jumlah(ps, (p) => p.harga_jual - p.modal), sisa: jumlah(ps, belumBayar) });
  const semuaJual = () => Object.values(Data.tabel('PenjualanPulsa')).sort((a, b) => (a.tanggal < b.tanggal ? 1 : a.tanggal > b.tanggal ? -1 : a.id < b.id ? 1 : -1));
  function kelompokJual(ps, f, nama) {
    const m = new Map();
    ps.forEach((p) => { const k = f(p); if (!m.has(k)) m.set(k, []); m.get(k).push(p); });
    return [...m].map(([k, xs]) => Object.assign({ k, nama: nama(xs[0]) }, hitungJual(xs))).sort((a, b) => b.untung - a.untung || b.jual - a.jual);
  }
  const perProduk = (ps) => kelompokJual(ps, produk, namaProduk), perOrang = (ps) => kelompokJual(ps, kunciOrang, (p) => p.pelanggan);
  const pendek = (n) => { const a = Math.abs(n), d = (x) => String(Math.round(x * 10) / 10).replace('.', ','); return (n < 0 ? '-' : '') + (a >= 999500 ? d(a / 1e6) + 'jt' : a >= 1000 ? d(a / 1000) + 'rb' : a); };
  const geserBulan = (b, n) => { const t = +b.slice(0, 4) * 12 + +b.slice(5) - 1 + n; return `${Math.floor(t / 12)}-${dua(t % 12 + 1)}`; };
  function halamanJual() {
    const semua = semuaJual(), ps = semua.filter(diBulan), t = hitungJual(ps), kini = hariIni().slice(0, 7), awal = geserBulan(kini, -5);
    const akhir = P.bulan !== 'semua' && (P.bulan > kini || P.bulan < awal) ? P.bulan : kini, bln = [5, 4, 3, 2, 1, 0].map((n) => geserBulan(akhir, -n));
    const u = bln.map((b) => jumlah(semua.filter((p) => p.tanggal.startsWith(b)), (p) => p.harga_jual - p.modal)), maks = Math.max(1, ...u);
    const isi = (g, jenis) => g.map((x) => `<button type="button" class="baris jual" data-aksi="rekapJual" data-jenis="${jenis}" data-nilai="${esc(x.k)}">${jenis === 'produk' ? ubin(rupaId(x.k).ikon, rupaId(x.k).warna) : huruf(x.nama, ORANG.PELANGGAN[1])}<span class="isi"><b class="satu">${esc(x.nama)}</b><small>${x.n} transaksi, ${rp(x.jual)}</small>${x.sisa && jenis === 'orang' ? `<small class="belum">Belum dibayar ${rp(x.sisa)}</small>` : ''}</span><span class="kanan"><small>Untung</small><b class="${x.untung < 0 ? 'lebih' : 'hijau'}">${rp(x.untung)}</b></span></button>`).join('');
    const o = perOrang(ps);
    return `<div class="total-hutang untung-jual">${hias('mahkota')}<div><span>Untung ${P.bulan === 'semua' ? 'semua bulan' : namaBulan(P.bulan)}</span><b>${rp(t.untung)}</b></div>${pilihBulan()}</div>
      <div class="kartu ringkas">${[['Transaksi', t.n], ['Total penjualan', rp(t.jual)], ['Modal', rp(t.modal)], ['Belum dibayar pelanggan', rp(t.sisa)]].map((r) => `<div class="antara"><span class="redup">${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
      <div class="kartu blok bulanan"><h2>Keuntungan per bulan</h2><div class="batang">${bln.map((b, i) => `<button type="button" data-aksi="pilihBulan" data-nilai="${b}" aria-pressed="${P.bulan === b}" aria-label="${namaBulan(b)}, untung ${rp(u[i])}"><b class="${u[i] < 0 ? 'lebih' : ''}">${pendek(u[i])}</b><span><i style="transform:scaleY(${Math.max(0, u[i]) / maks})"></i></span><small>${BLN[+b.slice(5) - 1]}</small></button>`).join('')}</div></div>
      ${ps.length ? `<div class="bagian"><h2 class="subjudul">Per kategori penjualan</h2><div class="kartu daftar">${isi(perProduk(ps), 'produk')}</div></div><div class="bagian"><h2 class="subjudul">Per pelanggan</h2><div class="kartu daftar">${isi(o.slice(0, P.banyak), 'orang')}</div>${lagi(o.length)}</div>` : `<div class="kartu kosong">Belum ada penjualan${P.bulan === 'semua' ? '' : ' di ' + namaBulan(P.bulan)}.</div>`}`;
  }
  /* Hutang pelanggan digabung per nama; Momi dan ii tetap satu kartu per hutang */
  const kunciNama = (n) => n.trim().replace(/\s+/g, ' ').toLowerCase(), kunciH = (h) => h.tipe + '|' + kunciNama(h.nama);
  function susunHutang(hs) {
    const g = new Map(), hasil = [];
    hs.forEach((h) => {
      if (h.tipe !== 'PELANGGAN') return hasil.push(h);
      const k = kunciH(h);
      if (!g.has(k)) { const x = { grup: true, k, tipe: h.tipe, nama: h.nama, tanggal: h.tanggal, isi: [] }; g.set(k, x); hasil.push(x); }
      g.get(k).isi.push(h);
    });
    return hasil;
  }
  const hutangOrang = (k) => Object.values(Data.tabel('Hutang')).filter((h) => kunciH(h) === k && Data.sisa(h.id) > 0);
  function kartuGrup(x) {
    const ids = x.isi.map((h) => h.id), total = jumlah(x.isi, (h) => h.total), sisa = jumlah(x.isi, (h) => Data.sisa(h.id)), n = x.isi.length, bukaIni = P.grupBuka.has(x.k), semua = ids.every((i) => P.centang.has(i));
    return `<div class="kartu hutang"><div class="atas"><button type="button" class="centang" data-aksi="centangGrup" data-nilai="${esc(x.k)}" aria-pressed="${semua}" aria-label="Pilih semua hutang ${esc(x.nama)} ${rp(sisa)}"><i>${ikon('cek', 16)}</i></button>${huruf(x.nama, ORANG[x.tipe][1])}<span class="isi"><b class="satu">${x.tipe === 'PELANGGAN' ? esc(x.nama) : 'Hutang ' + esc(x.nama)}</b><small class="satu">${n > 1 ? n + ' hutang, terakhir ' + tgl(x.tanggal) : esc(x.isi[0].catatan) + ', ' + tgl(x.tanggal)}</small></span>${n > 1 ? `<button type="button" class="aksi" data-aksi="bayarOrang" data-nilai="${esc(x.k)}">Bayar semua</button>` : `<button type="button" class="aksi" data-aksi="bayar" data-nilai="${ids[0]}">Bayar</button>`}</div>
      <div class="ukur"><i style="transform:scaleX(${(total - sisa) / total})"></i></div><div class="antara kecil"><span class="redup">Dibayar ${rp(total - sisa)} dari ${rp(total)}</span><b>Sisa ${rp(sisa)}</b></div>
      ${n > 1 ? `<button type="button" class="lihat-h" data-aksi="bukaGrup" data-nilai="${esc(x.k)}" aria-expanded="${bukaIni}">${bukaIni ? 'Sembunyikan rincian' : `Lihat ${n} hutang`}${ikon('kembali', 16)}</button>${bukaIni ? `<div class="sub-h">${x.isi.map((h) => `<div class="antara"><span class="isi"><b class="satu">${esc(h.catatan)}, ${tgl(h.tanggal)}</b><small>${h.total - Data.sisa(h.id) ? `Sisa ${rp(Data.sisa(h.id))} dari ${rp(h.total)}` : rp(h.total)}</small></span><button type="button" class="kecil-aksi" data-aksi="bayar" data-nilai="${h.id}">Bayar</button></div>`).join('')}</div>` : ''}` : ''}</div>`;
  }
  /* Dompet tujuan uang dari pelanggan: diingat, bawaannya Tunai */
  const ingat = (k, v) => { try { if (v) localStorage.setItem(k, v); return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const dompetTunai = () => Data.dompet().find((d) => /^(tunai|cash)$/i.test(d.nama.trim()));
  const pakaiDompet = (id) => (Data.dompet().some((d) => d.id === id) ? id : '');
  // Penjualan: modal selalu dari DANA, uang dari pelanggan selalu ke Tunai. Tetap bisa diganti per transaksi.
  const dompetNama = (re) => Data.dompet().find((d) => re.test(d.nama.trim()));
  const terimaAwal = () => (dompetTunai() || {}).id || dompetAktif();
  const modalAwal = () => pakaiDompet('dana') || (dompetNama(/^dana$/i) || {}).id || dompetAktif();
  const tombolTunai = (k) => (dompetTunai() ? '' : `<button type="button" class="label baru tunai" data-aksi="buatTunai" data-kunci="${k}">+ Buat dompet Tunai</button>`);
  const lagi = (n) => (n > P.banyak ? `<button type="button" class="kecil-aksi" data-aksi="lagi">Tampilkan lebih banyak</button>` : '');
  function infoData() {
    const n = Data.tunggu;
    if (Data.keadaan === 'kode') return 'Link pribadi tidak dikenali. Catatan aman di HP ini.';
    if (n) return `${n} catatan aman di HP ini dan menunggu dikirim ke Google Sheets.`;
    return Data.keadaan === 'ok' ? 'Semua catatan sudah tersimpan di Google Sheets.' : Data.keadaan === 'kirim' || Data.keadaan === 'diam' ? 'Sedang memeriksa Google Sheets.' : 'Belum tersambung ke Google Sheets. Akan dicoba lagi otomatis.';
  }
  function laporan() {
    const id = dompetAktif(), tx = Data.h().tx.filter((x) => x.dompet_id === id && x.sumber !== 'PENYESUAIAN' && diBulan(x)).sort((a, b) => (a.tanggal < b.tanggal ? 1 : a.tanggal > b.tanggal ? -1 : 0));
    const j = (f) => jumlah(tx.filter(f), (x) => x.nominal), tipe = (x) => { const b = Data.tabel('Pembayaran')[x.ref_id]; return b ? (Data.tabel('Hutang')[b.hutang_id] || {}).tipe : ''; };
    const untung = jumlah(tx.filter((x) => x.sumber === 'PULSA' && x.jenis === 'KELUAR'), (x) => { const p = Data.tabel('PenjualanPulsa')[x.ref_id]; return p ? p.harga_jual - p.modal : 0; });
    const ringkas = [['Pemasukan', j((x) => x.jenis === 'MASUK' && x.kategori_id)], ['Pengeluaran', j((x) => x.jenis === 'KELUAR' && x.kategori_id)], ['Hutang Momi dibayar', j((x) => x.sumber === 'BAYAR_HUTANG' && tipe(x) === 'MOMI')], ['Hutang ii dibayar', j((x) => x.sumber === 'BAYAR_HUTANG' && tipe(x) === 'II')], ['Pindah masuk', j((x) => x.sumber === 'PINDAH' && x.jenis === 'MASUK')], ['Pindah keluar', j((x) => x.sumber === 'PINDAH' && x.jenis === 'KELUAR')], ['Untung penjualan', untung]]
      .filter((r, i) => i < 4 || r[1]).map((r) => [r[0], rp(r[1])]);
    return { tx, ringkas };
  }

  /* ---------- Lembar bawah dan formulir ---------- */
  const PILIHAN = [['catat', 'KELUAR', 'Pengeluaran', 'keluar', '#FFE0E6', '#E57C97'], ['catat', 'MASUK', 'Pemasukan', 'masuk', '#DDF1D5', '#76B05C'], ['pulsa', '', 'Penjualan', 'Toko', '#FFEFC9', '#E9A93A'], ['pindah', '', 'Pindah Uang', 'pindah', '#DCEBFB', '#5C9FDE']];
  const LEMBAR = {
    pin() {
      if (Q.mode === 'lupa') return `<form data-form="lupaPin" novalidate><h2>Lupa PIN</h2><p class="redup">Tempel link pribadi Money Mom, yaitu link yang dipakai saat pertama membuka aplikasi. Kalau cocok, PIN lama dihapus dan bisa langsung buat PIN baru.</p><label>Link pribadi<input type="text" name="link" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://...#k=..."></label><p class="galat" role="alert"></p><div class="dua"><button type="button" class="kedua" data-aksi="pinMode" data-nilai="${Q.sebelum || 'buka'}">Batal</button><button type="submit" class="utama">Hapus PIN</button></div></form>`;
      const j = { buka: ['Masukkan PIN', 'Untuk melihat saldo Tabungan'], buat: ['Buat PIN', '4 angka untuk membuka saldo Tabungan'], buat2: ['Ulangi PIN', 'Ketik lagi 4 angka yang sama'], lama: ['PIN sekarang', 'Masukkan PIN lama dulu'], matikan: ['Matikan kunci', 'Masukkan PIN. Setelah itu saldo Tabungan selalu terlihat'] }[Q.mode];
      const lupa = ['buka', 'lama', 'matikan'].includes(Q.mode) ? '<button type="button" class="teks" data-aksi="pinMode" data-nilai="lupa">Lupa?</button>' : '<span></span>';
      return `<div class="pin"><span class="ubin besar" style="background:var(--aksi)">${ikon('gembok', 28)}</span><h2 tabindex="-1">${j[0]}</h2><p class="redup">${j[1]}</p>
        <div class="titik-pin${Q.galat ? ' goyang' : ''}" role="img" aria-label="${Q.isi.length} dari 4 angka">${[0, 1, 2, 3].map((i) => `<i class="${i < Q.isi.length ? 'isi' : ''}"></i>`).join('')}</div><p class="galat" role="alert">${esc(Q.galat)}</p>
        <div class="papan">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-aksi="pinAngka" data-nilai="${n}">${n}</button>`).join('')}${lupa}<button type="button" data-aksi="pinAngka" data-nilai="0">0</button><button type="button" class="teks" data-aksi="pinHapus" aria-label="Hapus satu angka">${ikon('hapusAngka', 26)}</button></div></div>`;
    },
    jual() {
      const ps = semuaJual().filter((p) => diBulan(p) && (S.jenis === 'produk' ? produk(p) : kunciOrang(p)) === S.nilai), t = hitungJual(ps);
      if (!ps.length) return '<p class="kosong">Belum ada penjualan.</p>';
      const pr = S.jenis === 'produk', nama = pr ? namaProduk(ps[0]) : ps[0].pelanggan, pecah = pr ? perOrang(ps) : perProduk(ps);
      return `<div class="rinci-atas">${pr ? ubin(rupaId(S.nilai).ikon, rupaId(S.nilai).warna, 'besar') : huruf(nama, ORANG.PELANGGAN[1])}<div class="isi"><h2>${esc(nama)}</h2><span class="redup">${P.bulan === 'semua' ? 'Semua bulan' : namaBulan(P.bulan)}, ${t.n} transaksi</span></div></div>
        <div class="tiga angka3"><div><small>Penjualan</small><b>${rp(t.jual)}</b></div><div><small>Untung</small><b>${rp(t.untung)}</b></div><div><small>Belum dibayar</small><b>${rp(t.sisa)}</b></div></div>
        ${pecah.length > 1 ? `<div class="cips pecah">${pecah.slice(0, 8).map((x) => `<span>${esc(x.nama)} <b>${x.n}x</b></span>`).join('')}</div>` : ''}
        ${ps.slice(0, 100).map((p) => { const b = belumBayar(p); return `<button type="button" class="baris" data-aksi="rinci" data-nilai="${p.id}"><span class="isi"><b class="satu">${esc(pr ? p.pelanggan : namaProduk(p))}</b><small>${tgl(p.tanggal)}, ${b ? 'belum dibayar ' + rp(b) : 'lunas'}</small></span><span class="kanan"><b>${rp(p.harga_jual)}</b><small>Untung ${rp(p.harga_jual - p.modal)}</small></span></button>`; }).join('')}${ps.length > 100 ? '<p class="redup">Menampilkan 100 transaksi terbaru.</p>' : ''}`;
    },
    pilih: () => `<h2>Mau catat apa?</h2><div class="dua">${PILIHAN.map((p) => `<button type="button" class="mau" data-aksi="buka" data-nilai="${p[0]}" data-jenis="${p[1]}" style="background:${p[4]}">${ubin(p[3], p[5], 'sedang')}${p[2]}</button>`).join('')}<button type="button" class="mau lebar" data-aksi="buka" data-nilai="sesuai" style="background:#E6E9FA">${ubin('imbang', '#7C8FD6', 'sedang')}<span class="isi">Sesuaikan Saldo<small>Samakan dengan uang yang sebenarnya</small></span></button></div>`,
    rinci() {
      const x = Data.tabel('Transaksi')[R.id]; if (!x) return '';
      const i = info(x), hid = x.sumber === 'MANUAL' || x.sumber === 'PULSA' ? x.ref_id : '', nb = hid ? Object.values(Data.tabel('Pembayaran')).filter((b) => b.hutang_id === hid).length : 0;
      const isi = [i.jenis === i.judul ? '' : i.jenis, x.sumber === 'PINDAH' ? '' : namaDompet(x.dompet_id), tgl(x.tanggal), i.pj ? `modal ${rp(i.pj.modal)}, dijual ${rp(i.pj.harga_jual)}, untung ${rp(i.pj.harga_jual - i.pj.modal)}` : '', i.tanda].filter(Boolean).join(', ');
      return `<div class="rinci-atas">${ubin(i.ikon, i.warna, 'besar')}<div class="isi"><h2>${esc(i.judul)}</h2><b class="angka">${rp(x.nominal)}</b></div></div><p class="redup">${esc(isi)}</p>${x.foto_id ? `<div class="foto-struk" data-foto="${x.foto_id}"><span class="redup">Memuat foto...</span></div>` : ''}
        ${R.yakin ? `<p class="awas">Hapus catatan ini?${nb ? ` ${nb} pembayaran hutangnya ikut terhapus.` : ''}${x.sumber === 'PINDAH' ? ' Saldo kedua dompet kembali seperti semula.' : x.sumber === 'PENYESUAIAN' ? ' Saldo kembali seperti sebelum disesuaikan.' : ''}</p><div class="dua"><button type="button" class="kedua" data-aksi="batalHapus">Batal</button><button type="button" class="utama merah" data-aksi="hapus">Ya, hapus</button></div>` : `<div class="dua"><button type="button" class="kedua" data-aksi="mintaHapus">Hapus</button>${x.sumber === 'PENYESUAIAN' ? '<button type="button" class="utama" data-aksi="tutup">Tutup</button>' : '<button type="button" class="utama" data-aksi="ubah">Ubah</button>'}</div>`}`;
    },
    kelola() {
      const d = K.tabel === 'Dompet', b = K.id ? Data.tabel(K.tabel)[K.id] : null, kunci = !d && b && ['k_jual', 'm_jual', 'j_pulsa'].includes(b.id), pakai = !d && b && (Object.values(Data.tabel('Transaksi')).some((x) => x.kategori_id === b.id) || Object.values(Data.tabel('PenjualanPulsa')).some((p) => produk(p) === b.id));
      return `<form data-form="kelola" novalidate><h2>${b ? 'Ubah' : 'Tambah'} ${d ? 'dompet' : 'kategori ' + { MASUK: 'pemasukan', KELUAR: 'pengeluaran', PENJUALAN: 'penjualan' }[K.jenis]}</h2><label>Nama<input type="text" name="nama" maxlength="16" value="${esc(b ? b.nama : '')}" autocomplete="off"></label>
        ${d ? `<label>Saldo awal<input type="text" inputmode="numeric" data-uang name="saldo" placeholder="0" value="${b && b.saldo_awal ? titik(b.saldo_awal) : ''}"></label><p class="redup">Saldo awal adalah uang di dompet sebelum catatan pertama. Untuk menyamakan saldo sekarang, pakai Sesuaikan Saldo.</p>` : `<div class="kolom" role="group" aria-label="Ikon"><span>Ikon</span><div class="pilih-ikon" style="--ini:${K.warna}">${PILIH_IKON.map((n) => `<button type="button" data-aksi="rupa" data-kunci="ikon" data-nilai="${n}" aria-pressed="${K.ikon === n}" aria-label="Ikon ${n}">${ikon(n, 24)}</button>`).join('')}</div></div><div class="kolom" role="group" aria-label="Warna"><span>Warna</span><div class="pilih-warna">${PILIH_WARNA.map((w) => `<button type="button" data-aksi="rupa" data-kunci="warna" data-nilai="${w[0]}" aria-pressed="${K.warna === w[0]}" aria-label="${w[1]}"><i style="background:${w[0]}">${ikon('cek', 18)}</i></button>`).join('')}</div></div>`}
        ${kunci ? '<p class="redup">Kategori ini dipakai otomatis oleh menu Penjualan, jadi tidak bisa dihapus. Nama, ikon, dan warnanya bisa diubah.</p>' : ''}<p class="galat" role="alert"></p>
        <div class="dua">${b && !kunci ? `<button type="button" class="kedua" data-aksi="${!d && !pakai ? 'hapusKat' : 'aktif'}">${!d && !pakai ? 'Hapus' : b.aktif ? 'Nonaktifkan' : 'Aktifkan'}</button>` : '<button type="button" class="kedua" data-aksi="batalKelola">Batal</button>'}<button type="submit" class="utama">Simpan</button></div></form>`;
    }
  };
  const grup = (label, kunci, isi, kelas) => `<div class="kolom" role="group" aria-label="${label}"><span>${label}</span><div class="${kelas || 'cips penuh'}">${isi.map((o) => (kelas ? `<button type="button" class="kat" data-aksi="isi" data-kunci="${kunci}" data-nilai="${esc(o[0])}" aria-pressed="${F[kunci] === o[0]}">${ubin(rupaId(o[0]).ikon, rupaId(o[0]).warna, 'kecil')}${esc(o[1])}</button>` : `<button type="button" class="cip" data-aksi="isi" data-kunci="${kunci}" data-nilai="${esc(o[0])}" aria-pressed="${F[kunci] === o[0]}">${esc(o[1])}</button>`)).join('')}${kelas ? `<button type="button" class="kat" data-aksi="katBaru"><span class="ubin kecil tambah">${ikon('tambah', 22)}</span>Tambah</button>` : ''}</div></div>`;
  function formulir() {
    const l = V.lap, ds = Data.dompet(true).filter((d) => d.aktif || d.id === F.dompet || d.id === F.tujuan).map((d) => [d.id, d.nama]), hs = l === 'bayar' ? F.hutang.map((id) => Data.tabel('Hutang')[id]) : [];
    const judul = { catat: (F.edit ? 'Ubah ' : '') + (F.jenis === 'MASUK' ? 'Pemasukan' : 'Pengeluaran'), pulsa: F.edit ? 'Ubah Penjualan' : 'Penjualan', pindah: (F.edit ? 'Ubah ' : '') + 'Pindah Uang', bayar: F.edit ? 'Ubah Pembayaran' : 'Bayar Hutang', sesuai: 'Sesuaikan Saldo' }[l];
    const nominal = `<label class="nominal">Nominal<span>Rp<input type="text" inputmode="numeric" data-uang data-kunci="nominal" placeholder="0" value="${F.nominal ? titik(F.nominal) : ''}" autocomplete="off"></span></label>`;
    let isi = '';
    if (l === 'catat') {
      isi = nominal + grup('Kategori', 'kat', Data.kategori(F.jenis, true).filter((k) => (k.aktif && !['k_jual', 'm_jual'].includes(k.id)) || k.id === F.kat).map((k) => [k.id, k.nama]), 'kats') + grup(F.jenis === 'MASUK' ? 'Masuk ke dompet' : 'Dari dompet', 'dompet', ds) +
        (F.jenis === 'KELUAR' ? grup('Tanda hutang', 'tanda', [['', 'Bukan'], ['MOMI', 'Hutang Momi'], ['II', 'Hutang ii']]) : '');
    } else if (l === 'pulsa') {
      const nm = [...new Set(Object.values(Data.tabel('PenjualanPulsa')).sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1)).map((p) => p.pelanggan))];
      isi = grup('Kategori penjualan', 'produk', Data.kategori('PENJUALAN', true).filter((k) => k.aktif || k.id === F.produk).map((k) => [k.id, k.nama]), 'kats') + `<label class="kolom"><span>Pelanggan</span><input type="text" data-kunci="pelanggan" maxlength="40" placeholder="Nama pelanggan" value="${esc(F.pelanggan)}" list="pelanggan" autocomplete="off"></label><datalist id="pelanggan">${nm.map((n) => `<option value="${esc(n)}">`).join('')}</datalist>
        ${nm.length ? `<div class="cips saran">${nm.slice(0, 4).map((n) => `<button type="button" class="label" data-aksi="saran" data-nilai="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : ''}
        <div class="dua">${[['modal', 'Modal'], ['jual', 'Harga jual']].map((k) => `<label class="kolom"><span>${k[1]}</span><input type="text" class="tebal" inputmode="numeric" data-uang data-kunci="${k[0]}" placeholder="0" value="${F[k[0]] ? titik(F[k[0]]) : ''}" autocomplete="off"></label>`).join('')}</div><div class="untung"></div>` +
        grup('Modal dari', 'dompet', ds) + grup('Cara bayar', 'cara', [['TUNAI', 'Bayar sekarang'], ['HUTANG', 'Hutang']]) + `<div id="grup-terima"${F.cara === 'TUNAI' ? '' : ' hidden'}>${grup('Uang dari pelanggan masuk ke', 'tujuan', ds)}${tombolTunai('tujuan')}</div>`;
    } else if (l === 'pindah') {
      isi = nominal + grup('Dari', 'dompet', ds) + `<div class="antara"><span class="redup" id="saldo-asal"></span><button type="button" class="kecil-aksi ikon-teks" data-aksi="tukar">${ikon('tukar', 20)}Tukar</button></div>` + grup('Ke', 'tujuan', ds);
    } else if (l === 'sesuai') {
      isi = grup('Dompet', 'dompet', ds) + `<div class="info-bayar"><div class="antara"><span>Saldo di aplikasi</span><b id="saldo-app"></b></div></div><label class="nominal">Uang sebenarnya sekarang<span>Rp<input type="text" inputmode="numeric" data-uang data-nol data-kunci="saldo" placeholder="0" value="${F.saldo === '' || F.saldo == null ? '' : titik(F.saldo)}" autocomplete="off"></span></label><div class="untung selisih"></div><p class="redup">Hanya saldo yang berubah. Tidak dihitung sebagai pemasukan atau pengeluaran, dan tidak masuk laporan.</p>`;
    } else {
      const total = jumlah(hs, (h) => sisaUntuk(h.id));
      isi = `<div class="info-bayar">${hs.length === 1 ? `<b class="nama">${esc(hs[0].nama)}</b><span>${esc(hs[0].catatan)}, ${tgl(hs[0].tanggal)}</span><div class="antara"><span>Total ${rp(hs[0].total)}</span><b>Sisa ${rp(total)}</b></div>` : `${hs.map((h) => `<div class="antara"><span>${esc(h.nama)}, ${esc(h.catatan)}</span><b>${rp(sisaUntuk(h.id))}</b></div>`).join('')}<div class="antara jumlah"><b>Total</b><b>${rp(total)}</b></div><small>Semua dibayar sampai lunas.</small>`}</div>` + (hs.length === 1 ? nominal : '') + grup('Uang bayarnya masuk ke dompet', 'dompet', ds) + tombolTunai('dompet');
    }
    if (l !== 'sesuai') isi += `<label class="kolom"><span>Tanggal</span><input type="date" data-kunci="tanggal" value="${F.tanggal}" max="2099-12-31"></label>`;
    if (l === 'catat' || l === 'pindah' || l === 'sesuai') isi += `<label class="kolom"><span>Catatan <small>boleh kosong</small></span><input type="text" data-kunci="catatan" maxlength="80" placeholder="Misalnya: ${l === 'sesuai' ? 'lupa mencatat jajan' : l === 'pindah' ? 'uang simpanan' : F.jenis === 'MASUK' ? 'uang bulanan' : 'sayur dan telur'}" value="${esc(F.catatan)}" autocomplete="off"></label>`;
    if (l === 'catat' || l === 'bayar') isi += `<label class="berkas foto">${ikon('kamera', 22)}<span>${F.fotoId ? 'Ganti foto' : l === 'bayar' ? 'Foto bukti bayar, boleh kosong' : 'Foto struk, boleh kosong'}</span><input type="file" accept="image/*" data-ubah="foto"></label>`;
    return `<form data-form="catatan" class="form" novalidate><header><button type="button" class="balik" data-aksi="tutup" aria-label="Kembali">${ikon('kembali', 22)}</button><h1>${judul}</h1></header><div class="gulir">${isi}</div><footer><p class="galat" role="alert"></p><button type="submit" class="utama">Simpan</button></footer></form>`;
  }
  const sisaUntuk = (id) => Data.sisa(id) + (F && F.edit && V.lap === 'bayar' ? F.lama : 0);
  function segarkanForm() {
    const gt = $('#grup-terima'); if (gt) gt.hidden = F.cara !== 'TUNAI';
    if (V.lap === 'sesuai') {
      const n = Data.h().saldo[F.dompet] || 0, s = F.saldo === '' ? null : F.saldo - n, e = $('#layar .selisih');
      if (tersembunyi(F.dompet)) { $('#saldo-app').innerHTML = `<button type="button" class="kecil-aksi ikon-teks" data-aksi="intip">${ikon('gembok', 18)}Lihat dengan PIN</button>`; e.classList.remove('rugi'); e.classList.add('netral'); e.innerHTML = '<span>Saldo Tabungan tertutup. Masukkan PIN dulu.</span>'; return; }
      $('#saldo-app').textContent = rp(n); e.classList.toggle('rugi', s < 0); e.classList.toggle('netral', !s);
      e.innerHTML = s === null ? '<span>Isi uang yang sebenarnya</span>' : s ? `<span>Saldo ${s > 0 ? 'ditambah' : 'dikurangi'}</span><b>${rp(Math.abs(s))}</b>` : '<span>Saldo sudah sama</span>';
      return;
    }
    const u = $('#layar .untung');
    if (u) { const n = (F.jual || 0) - (F.modal || 0), ada = F.jual && F.modal; u.classList.toggle('rugi', ada && n < 0); u.innerHTML = `<span>${ada && n < 0 ? 'Rugi, harga jual di bawah modal' : 'Untung'}</span><b>${ada ? rp(n) : 'Rp0'}</b>`; }
    const s = $('#saldo-asal');
    if (s) { const n = Data.h().saldo[F.dompet] || 0; s.textContent = (F.nominal > n ? 'Melebihi saldo ' : 'Saldo ') + `${namaDompet(F.dompet)} ${tersembunyi(F.dompet) ? (F.nominal > n ? '' : 'tertutup') : rp(n)}`.trim(); s.classList.toggle('lebih', F.nominal > n); }
  }
  const statusSukses = () => (Data.tunggu === 0 && Data.keadaan === 'ok' ? 'Sudah masuk ke Google Sheets' : Data.keadaan === 'luring' || Data.keadaan === 'gagal' ? 'Aman di HP, dikirim saat internet tersambung' : 'Aman di HP, sedang dikirim ke Google Sheets');
  const layarSukses = () => `<div class="sukses"><div class="besar">${potret()}<i>${ikon('cek', 36)}</i></div><h1 tabindex="-1">Sukses disimpan</h1><div class="kartu"><span class="redup">${esc(sukses.judul)}</span><b>${rp(sukses.nominal)}</b><span>${esc(sukses.info)}</span></div><p id="status-sukses" role="status">${statusSukses()}</p><div class="dua"><button type="button" class="kedua" data-aksi="pilih">Catat lagi</button><button type="button" class="utama" data-aksi="selesai">Selesai</button></div></div>`;

  /* ---------- Navigasi: instan, tombol kembali HP ikut bekerja ---------- */
  const sedangCari = (t) => { const a = document.activeElement; return !!a && !!a.dataset && a.dataset.cari === t; };
  function gambarDaftar(t) { const n = $('#hal-' + t + ' .isi-daftar'); if (n) n.innerHTML = DAFTAR[t](); const s = $('#hal-' + t + ' .cari button'); if (s) s.hidden = !P.cari[t]; }
  function gambar(t) {
    if (!kotor.has(t)) return;
    kotor.delete(t);
    // Selama mengetik, kotak cari tidak digambar ulang supaya papan ketik tidak tertutup
    if (sedangCari(t)) { gambarDaftar(t); tertunda.add(t); return; }
    $('#hal-' + t).innerHTML = HAL[t](); }
  const tertunda = new Set();
  function gambarMenu() {
    const bl = hariIni().slice(0, 7), ub = jumlah(semuaJual().filter((p) => p.tanggal.startsWith(bl)), (p) => p.harga_jual - p.modal);
    const untung = `<div class="premium">${hias('mahkota')}<span>Untung ${namaBulan(bl)}</span><b>${rp(ub)}</b><button type="button" data-aksi="lihatJual">Lihat penjualan</button></div>`;
    const siapa = `<button type="button" class="siapa" data-aksi="tab" data-nilai="profil" aria-label="Buka profil"><span class="bundar">${potret()}</span><b class="satu">Hai, ${esc(Data.atur('nama') || 'Momi')}!</b></button>`;
    const n = (id, l, i) => `<button type="button" data-aksi="tab" data-nilai="${id}">${ikon(i)}<span>${l}</span></button>`;
    $('#menu').innerHTML = siapa + n('beranda', 'Beranda', 'home') + n('baru', 'Baru Saja', 'jam') + `<button type="button" class="plus" data-aksi="pilih" aria-label="Catat baru">${ikon('tambah', 30)}<span>Catat baru</span></button>` + n('hutang', 'Hutang', 'nota') + n('laporan', 'Laporan', 'grafik') + untung;
  }
  const tandaiMenu = () => $$('#menu [data-nilai]').forEach((b) => (b.dataset.nilai === V.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  let lapLama = null, fokusLama = null, bersih = 0;
  function tampil() {
    gambar(V.tab);
    TAB.forEach((t) => { const e = $('#hal-' + t), on = t === V.tab; e.classList.toggle('aktif', on); e.inert = !on || !!V.lap; });
    tandaiMenu();
    $('#menu').inert = !!V.lap;
    if (V.lap === lapLama) return;
    const L = $('#lembar'), Y = $('#layar'), keL = !!LEMBAR[V.lap], keY = !!V.lap && !keL;
    clearTimeout(bersih);
    if (keL) L.innerHTML = LEMBAR[V.lap]();
    if (keY) { Y.innerHTML = V.lap === 'sukses' ? layarSukses() : formulir(); Y.setAttribute('aria-label', V.lap === 'sukses' ? 'Sukses disimpan' : 'Formulir'); segarkanForm(); }
    L.classList.toggle('buka', keL); L.inert = !keL; Y.classList.toggle('buka', keY); Y.inert = !keY; $('#tirai').classList.toggle('buka', keL); $('#tirai').classList.toggle('form', keY);
    if (V.lap && !lapLama) fokusLama = document.activeElement && document.activeElement.dataset.cari ? null : document.activeElement;
    if (V.lap) { const f = $('h1[tabindex], .balik, button', keL ? L : Y); if (f) f.focus({ preventScroll: true }); if (keL) muatFoto(L); }
    else { if (fokusLama && fokusLama.isConnected) fokusLama.focus({ preventScroll: true }); bersih = setTimeout(() => { if (!V.lap) { L.innerHTML = ''; Y.innerHTML = ''; } }, 320); }
    lapLama = V.lap;
  }
  function ke(tab) {
    if (tab === V.tab && !V.lap) { $('#hal-' + tab).scrollTo({ top: 0, behavior: 'smooth' }); return; }
    P.banyak = 60;
    ['baru', 'laporan'].forEach((t) => { if (P.cari[t]) { P.cari[t] = ''; kotor.add(t); } });
    if (document.activeElement && document.activeElement.dataset.cari) document.activeElement.blur();
    const d = V.d;
    if (tab === 'beranda' && d) { V = { tab, lap: null, d: 0 }; tampil(); history.go(-d); return; }
    V = { tab, lap: null, d: d || (tab === 'beranda' ? 0 : 1) };
    history[d || tab === 'beranda' ? 'replaceState' : 'pushState'](V, ''); tampil();
  }
  function buka(lap) {
    $('#pesan').classList.remove('buka');
    const ganti = !!V.lap;
    if (lap === V.lap) lapLama = null;
    V = { tab: V.tab, lap, d: V.d + (ganti ? 0 : 1) };
    history[ganti ? 'replaceState' : 'pushState'](V, ''); tampil();
  }
  function tutup() { if (V.lap) history.back(); }
  addEventListener('popstate', (e) => {
    const s = e.state;
    if (!s || !s.tab) { history.replaceState(V, ''); Data.pasangKode(Data.ambilKode(location.hash) || Data.kode); Data.sinkron(); return; }
    // Formulir yang sudah ditutup tidak dibuka lagi lewat tombol maju
    V = s.lap && s.lap !== lapLama ? { tab: s.tab, lap: null, d: s.d } : s;
    tampil();
  });

  function pesan(t) { const p = $('#pesan'); p.textContent = t; p.classList.add('buka'); clearTimeout(pesan.w); pesan.w = setTimeout(() => p.classList.remove('buka'), 4200); }
  function galat(t, el) { const g = $('.galat', $('#layar.buka') || $('#lembar')); if (g) g.textContent = t; if (el) el.focus(); bekerja = false; }

  /* ---------- Menyimpan ---------- */
  async function kirim(isi, foto) { await Data.simpan(isi, foto); }
  const stempel = (id) => ((Data.tabel('Transaksi')[id] || {}).dibuat || new Date().toISOString());
  const tx = (id, o) => Object.assign({ id, sumber: 'MANUAL', kategori_id: '', catatan: '', foto_id: '', ref_id: id, dibuat: stempel(id) }, o);
  async function simpanCatatan() {
    if (bekerja) return; bekerja = true;
    const l = V.lap, f = F, inp = (k) => $(`#layar [data-kunci="${k}"]`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.tanggal)) return galat('Tanggal belum diisi.', inp('tanggal'));
    const isi = {}; let hasil;
    if (l === 'sesuai') {
      const n = Data.h().saldo[f.dompet] || 0, s = f.saldo - n, id = Data.buatId('s');
      if (tersembunyi(f.dompet)) return galat('Saldo Tabungan tertutup. Ketuk Lihat dengan PIN dulu.');
      if (f.saldo === '') return galat('Isi uang yang sebenarnya dulu.', inp('saldo'));
      if (!s) return galat('Saldo sudah sama, tidak perlu disesuaikan.');
      isi.Transaksi = [tx(id, { tanggal: f.tanggal, jenis: s > 0 ? 'MASUK' : 'KELUAR', sumber: 'PENYESUAIAN', dompet_id: f.dompet, nominal: Math.abs(s), catatan: f.catatan.trim() })];
      hasil = { judul: `Saldo ${namaDompet(f.dompet)} sekarang`, nominal: f.saldo, info: `${s > 0 ? 'Ditambah' : 'Dikurangi'} ${rp(Math.abs(s))}` };
    } else if (l === 'pulsa') {
      const ketik = f.pelanggan.trim().replace(/\s+/g, ' '), kenal = f.edit ? null : semuaJual().find((x) => kunciOrang(x) === ketik.toLowerCase());
      const p = kenal ? kenal.pelanggan : ketik, id = f.edit || Data.buatId('p'), ht = f.cara === 'HUTANG', sudah = f.edit ? Data.h().dibayar[id] || 0 : 0;
      if (!Data.tabel('Kategori').k_jual) return galat('Kode.gs di Google perlu diperbarui ke versi 3 dulu.');
      if (!f.produk) return galat('Pilih kategori penjualan dulu.');
      if (!p) return galat('Nama pelanggan belum diisi.', inp('pelanggan'));
      if (!f.modal) return galat('Modal belum diisi.', inp('modal'));
      if (!f.jual) return galat('Harga jual belum diisi.', inp('jual'));
      if (sudah && (!ht || f.jual < sudah)) return galat(`Hutang ini sudah dibayar ${rp(sudah)}.`);
      const np = namaKat(f.produk);
      isi.PenjualanPulsa = [{ id, tanggal: f.tanggal, pelanggan: p, modal: f.modal, harga_jual: f.jual, cara_bayar: f.cara, produk: f.produk }];
      isi.Transaksi = [tx(id, { tanggal: f.tanggal, jenis: 'KELUAR', sumber: 'PULSA', dompet_id: f.dompet, kategori_id: 'k_jual', nominal: f.modal, catatan: np + ' ' + p })];
      if (!ht && !pakaiDompet(f.tujuan)) return galat('Pilih dompet tujuan uang dari pelanggan.');
      if (!ht) isi.Transaksi.push(tx(id + 'm', { ref_id: id, tanggal: f.tanggal, jenis: 'MASUK', sumber: 'PULSA', dompet_id: f.tujuan, kategori_id: 'm_jual', nominal: f.jual, catatan: p + ' bayar ' + np }));
      else if (Data.tabel('Transaksi')[id + 'm']) isi.Transaksi.push({ id: id + 'm', dihapus: new Date().toISOString() });
      if (ht) isi.Hutang = [{ id, tanggal: f.tanggal, tipe: 'PELANGGAN', nama: p, catatan: np, total: f.jual }];
      else if (Data.tabel('Hutang')[id]) isi.Hutang = [{ id, dihapus: new Date().toISOString() }];
      hasil = { judul: np + ' ' + p, nominal: f.jual, info: ht ? `Modal dari ${namaDompet(f.dompet)}, dicatat sebagai hutang` : `Modal dari ${namaDompet(f.dompet)}, uang masuk ke ${namaDompet(f.tujuan)}` };
    } else if (l === 'bayar') {
      const hs = f.hutang.map((id) => Data.tabel('Hutang')[id]).filter(Boolean), satu = hs.length === 1, sisa = jumlah(hs, (h) => sisaUntuk(h.id));
      if (satu && !f.nominal) return galat('Nominal belum diisi.', inp('nominal'));
      if (satu && f.nominal > sisa) return galat(`Melebihi sisa hutang ${rp(sisa)}.`, inp('nominal'));
      isi.Pembayaran = []; isi.Transaksi = [];
      if (!hs.some((h) => h.tipe === 'PELANGGAN')) ingat('mm_terima_kel', f.dompet);
      hs.forEach((h) => {
        const n = satu ? f.nominal : sisaUntuk(h.id), id = f.edit || Data.buatId('b'), k = h.tipe === 'PELANGGAN' ? (Data.tabel('Kategori').m_jual || Data.kategori('MASUK', true).find((x) => x.nama === 'Pulsa') || {}).id || '' : '';
        isi.Pembayaran.push({ id, hutang_id: h.id, tanggal: f.tanggal, dompet_id: f.dompet, nominal: n, foto_id: f.fotoId });
        isi.Transaksi.push(tx(id + 't', { ref_id: id, tanggal: f.tanggal, jenis: 'MASUK', sumber: 'BAYAR_HUTANG', dompet_id: f.dompet, kategori_id: k, nominal: n, catatan: h.nama + ' bayar hutang', foto_id: f.fotoId }));
      });
      hasil = satu ? { judul: hs[0].nama + ' bayar hutang', nominal: f.nominal, info: sisa > f.nominal ? 'Sisa ' + rp(sisa - f.nominal) : 'Hutang sudah lunas' } : { judul: hs.length + ' hutang dibayar', nominal: sisa, info: 'Semua lunas, masuk ke ' + namaDompet(f.dompet) };
      P.centang.clear();
    } else {
      if (!f.nominal) return galat('Nominal belum diisi.', inp('nominal'));
      if (l === 'pindah') {
        if (!f.tujuan || f.tujuan === f.dompet) return galat('Pilih dompet tujuan yang berbeda.');
        const id = f.edit || Data.buatId('g'), ket = `${namaDompet(f.dompet)} ke ${namaDompet(f.tujuan)}`, cat = ket + (f.catatan.trim() ? ', ' + f.catatan.trim() : '');
        isi.Transaksi = [tx(id, { tanggal: f.tanggal, jenis: 'KELUAR', sumber: 'PINDAH', dompet_id: f.dompet, nominal: f.nominal, catatan: cat }), tx(id + 'm', { ref_id: id, tanggal: f.tanggal, jenis: 'MASUK', sumber: 'PINDAH', dompet_id: f.tujuan, nominal: f.nominal, catatan: cat })];
        hasil = { judul: 'Pindah uang', nominal: f.nominal, info: ket };
      } else {
        if (!f.kat) return galat('Pilih kategori dulu.');
        const id = f.edit || Data.buatId('t'), tanda = f.jenis === 'KELUAR' ? f.tanda : '', sudah = f.edit ? Data.h().dibayar[id] || 0 : 0;
        if (sudah && (!tanda || f.nominal < sudah)) return galat(`Hutang ini sudah dibayar ${rp(sudah)}.`);
        isi.Transaksi = [tx(id, { tanggal: f.tanggal, jenis: f.jenis, dompet_id: f.dompet, kategori_id: f.kat, nominal: f.nominal, catatan: f.catatan.trim(), foto_id: f.fotoId })];
        if (tanda) isi.Hutang = [{ id, tanggal: f.tanggal, tipe: tanda, nama: ORANG[tanda][0], catatan: f.catatan.trim() || namaKat(f.kat), total: f.nominal }];
        else if (Data.tabel('Hutang')[id]) isi.Hutang = [{ id, dihapus: new Date().toISOString() }];
        hasil = { judul: `${f.jenis === 'KELUAR' ? 'Pengeluaran' : 'Pemasukan'} ${namaKat(f.kat)}`, nominal: f.nominal, info: `${f.jenis === 'KELUAR' ? 'Dari' : 'Ke'} ${namaDompet(f.dompet)}${tanda ? ', Hutang ' + ORANG[tanda][0] : ''}` };
      }
    }
    try { await kirim(isi, f.foto); } catch (e) { return galat(e.message); }
    sukses = hasil; F = null; bekerja = false;
    if (V.lap === l) buka('sukses');
  }
  async function hapus() {
    if (bekerja) return; bekerja = true;
    const x = Data.tabel('Transaksi')[R.id], w = new Date().toISOString(), isi = { Transaksi: [], Pembayaran: [], Hutang: [] }, buang = (t, id) => { if (Data.tabel(t)[id]) (isi[t] = isi[t] || []).push({ id, dihapus: w }); };
    const ref = x.ref_id;
    Object.values(Data.tabel('Transaksi')).filter((y) => y.ref_id === ref).forEach((y) => buang('Transaksi', y.id));
    if (x.sumber === 'BAYAR_HUTANG') buang('Pembayaran', ref);
    else {
      Object.values(Data.tabel('Pembayaran')).filter((b) => b.hutang_id === ref).forEach((b) => { buang('Pembayaran', b.id); buang('Transaksi', b.id + 't'); });
      buang('Hutang', ref); buang('PenjualanPulsa', ref);
    }
    try { await kirim(isi); pesan('Catatan sudah dihapus.'); } catch (e) { pesan(e.message); }
    bekerja = false; tutup();
  }
  async function atur(o, foto) { try { await kirim({ Pengaturan: Object.keys(o).map((k) => ({ id: k, nilai: o[k] })) }, foto); } catch (e) { pesan(e.message); } }
  async function simpanKelola(form) {
    const t = K.tabel, b = K.id ? Data.tabel(t)[K.id] : null, nama = form.nama.value.trim().replace(/\s+/g, ' '), jenis = b ? b.jenis : K.jenis;
    if (!nama) return galat('Nama belum diisi.', form.nama);
    if (Object.values(Data.tabel(t)).some((x) => x.id !== K.id && x.nama.toLowerCase() === nama.toLowerCase() && (t === 'Dompet' || x.jenis === jenis))) return galat('Nama ini sudah dipakai.', form.nama);
    const o = { id: K.id || Data.buatId(t === 'Dompet' ? 'd' : 'k'), nama, urutan: b ? b.urutan : 1 + Math.max(0, ...Object.values(Data.tabel(t)).map((x) => x.urutan)), aktif: b ? b.aktif : true };
    if (t === 'Dompet') o.saldo_awal = angka(form.saldo.value); else Object.assign(o, { jenis, ikon: K.ikon, warna: K.warna });
    try { await kirim({ [t]: [o] }); } catch (e) { return galat(e.message); }
    if (K.kembali) { F = K.kembali; F[K.lap === 'pulsa' ? 'produk' : 'kat'] = o.id; buka(K.lap); } else tutup();
  }

  /* ---------- Foto ---------- */
  async function kecilkan(file, persegi) {
    const u = URL.createObjectURL(file);
    try {
      const g = new Image(); g.src = u; await g.decode();
      const s = Math.min(g.naturalWidth, g.naturalHeight), maks = persegi ? 480 : 1000, k = persegi ? 1 : Math.min(1, maks / Math.max(g.naturalWidth, g.naturalHeight));
      const c = document.createElement('canvas'); c.width = persegi ? Math.min(maks, s) : Math.round(g.naturalWidth * k); c.height = persegi ? c.width : Math.round(g.naturalHeight * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      if (persegi) x.drawImage(g, (g.naturalWidth - s) / 2, (g.naturalHeight - s) / 2, s, s, 0, 0, c.width, c.height); else x.drawImage(g, 0, 0, c.width, c.height);
      let q = 0.75, r = c.toDataURL('image/jpeg', q);
      while (r.length > 266000 && q > 0.3) { q -= 0.12; r = c.toDataURL('image/jpeg', q); }   // sekitar 200 KB
      return r;
    } catch (e) { throw new Error('Foto tidak bisa dibaca. Coba foto lain.'); } finally { URL.revokeObjectURL(u); }
  }
  function muatFoto(n) { $$('[data-foto]', n).forEach((e) => Data.ambilFoto(e.dataset.foto).then((u) => { e.innerHTML = `<img src="${u}" alt="Foto catatan">`; }, () => { e.innerHTML = '<span class="redup">Foto belum bisa dimuat. Periksa internet.</span>'; })); }
  function muatProfil() {
    const id = Data.atur('foto_profil');
    if (id === fotoProfilId) return;
    fotoProfilId = id; fotoProfil = '';
    if (id) Data.ambilFoto(id).then((u) => { if (fotoProfilId === id) { fotoProfil = u; segar(); } }, () => { fotoProfilId = ''; });
  }

  async function unduhPdf() {
    const lj = P.sub === 'jual', l = laporan(), d = lj ? 'Penjualan' : namaDompet(P.dompet), masa = P.bulan === 'semua' ? 'semua bulan' : namaBulan(P.bulan), buat = `Dibuat ${tgl(hariIni())} ${hariIni().slice(0, 4)}.`, jt = (j) => rekap(j, l.tx).isi.map((k) => [k.nama, rp(k.n), k.p + '%']);
    const isiJual = () => {
      const ps = semuaJual().filter(diBulan), t = hitungJual(ps), g = (xs) => xs.map((x) => [`${x.nama} (${x.n} transaksi, ${rp(x.jual)})`, rp(x.untung), t.untung > 0 ? Math.round(x.untung / t.untung * 100) + '%' : '']);
      return { judul: 'Laporan Penjualan Money Mom', sub: `Semua dompet, ${masa}. ${buat}`, ringkas: [['Transaksi', String(t.n)], ['Total penjualan', rp(t.jual)], ['Modal', rp(t.modal)], ['Keuntungan', rp(t.untung)], ['Belum dibayar pelanggan', rp(t.sisa)]], kategori: [{ judul: 'Keuntungan per kategori penjualan', isi: g(perProduk(ps)) }, { judul: 'Keuntungan per pelanggan', isi: g(perOrang(ps)) }], kolom: ['Pelanggan', 'Kategori', 'Harga jual', 'Untung'], transaksi: ps.map((p) => [tgl(p.tanggal), p.pelanggan, namaProduk(p), rp(p.harga_jual), rp(p.harga_jual - p.modal)]) };
    };
    const b = Pdf.buat(lj ? isiJual() : { judul: 'Laporan Money Mom', sub: `Dompet ${d}, ${masa}. ${buat}`, ringkas: [['Saldo saat ini', tersembunyi(P.dompet) ? 'Tertutup' : rp(Data.h().saldo[P.dompet] || 0)]].concat(l.ringkas), kategori: [{ judul: 'Pengeluaran per kategori', isi: jt('KELUAR') }, { judul: 'Pemasukan per kategori', isi: jt('MASUK') }], transaksi: l.tx.map((x) => { const i = info(x); return [tgl(x.tanggal), i.judul, i.jenis, x.jenis === 'MASUK' ? rp(x.nominal) : '', x.jenis === 'KELUAR' ? rp(x.nominal) : '']; }) });
    const nama = `Money_Mom_${d.replace(/[^A-Za-z0-9]+/g, '_')}_${P.bulan}.pdf`, f = new File([b], nama, { type: 'application/pdf' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: nama }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nama; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); pesan('Laporan PDF diunduh.');
  }

  /* ---------- Semua ketukan lewat satu pintu ---------- */
  function bukaBayar(ids) { const tp = ids.some((i) => (Data.tabel('Hutang')[i] || {}).tipe === 'PELANGGAN'); F = formBaru({ hutang: ids, nominal: ids.length === 1 ? Data.sisa(ids[0]) : 0, dompet: tp ? terimaAwal() : pakaiDompet(ingat('mm_terima_kel')) || dompetAktif() }); buka('bayar'); }
  const formBaru = (o) => Object.assign({ edit: '', jenis: 'KELUAR', nominal: 0, kat: '', dompet: dompetAktif(), tujuan: '', tanda: '', tanggal: hariIni(), catatan: '', fotoId: '', foto: null, produk: '', pelanggan: '', modal: 0, jual: 0, cara: 'HUTANG', hutang: [], lama: 0, saldo: '' }, o);
  const ubahPilihan = (b) => $$('[data-aksi="' + b.dataset.aksi + '"]' + (b.dataset.kunci ? `[data-kunci="${b.dataset.kunci}"]` : ''), b.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === b));
  function hanya(...t) { t.forEach((x) => kotor.add(x)); gambar(V.tab); nanti(); }
  const IKON_AWAL = { KELUAR: 'Belanja', MASUK: 'Koin', PENJUALAN: 'Toko' };
  function gambarPin() { if (V.lap !== 'pin' || !Q) return; $('#lembar').innerHTML = LEMBAR.pin(); const i = $('#lembar input'); if (i) i.focus({ preventScroll: true }); }
  const acakHex = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => x.toString(16).padStart(2, '0')).join('');
  async function hashPin(pin, garam) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(garam + ':' + pin)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
  async function cocokPin(pin) { const [g, h] = pinSaldo().split('.'); return !!h && (await hashPin(pin, g)) === h; }
  function kunciLagi() { clearTimeout(tutupNanti); if (!terbuka) return; terbuka = false; hanya('beranda', 'laporan', 'profil'); if (V.lap && $('#layar.buka')) segarkanForm(); }
  function bukaSaldo() { terbuka = true; clearTimeout(tutupNanti); tutupNanti = setTimeout(kunciLagi, 180000); hanya('beranda', 'laporan', 'profil'); }
  function selesaiPin(teks) { const k = Q && Q.kembali; Q = null; if (k) { F = k.F; buka(k.lap); } else tutup(); if (teks) setTimeout(() => pesan(teks), 60); }
  async function ketikPin(d) {
    if (!Q || Q.sibuk || Q.isi.length >= 4) return;
    if (Date.now() < jedaPin) { Q.galat = `Terlalu sering salah. Coba lagi ${Math.ceil((jedaPin - Date.now()) / 1000)} detik lagi.`; return gambarPin(); }
    Q.isi += d; Q.galat = ''; gambarPin();
    if (Q.isi.length < 4) return;
    Q.sibuk = true; await new Promise((r) => setTimeout(r, 140));
    const pin = Q.isi; Q.isi = '';
    try {
      if (Q.mode === 'buat') { Q.pertama = pin; Q.mode = 'buat2'; return gambarPin(); }
      if (Q.mode === 'buat2') {
        if (pin !== Q.pertama) { Q.mode = 'buat'; Q.galat = 'PIN tidak sama. Ulangi dari awal.'; return gambarPin(); }
        const g = acakHex(8); await atur({ pin_saldo: g + '.' + (await hashPin(pin, g)) });
        terbuka = false; return selesaiPin('PIN tersimpan. Saldo Tabungan sekarang tertutup.');
      }
      if (!(await cocokPin(pin))) { if (++salahPin >= 5) { salahPin = 0; jedaPin = Date.now() + 30000; } Q.galat = 'PIN salah.'; return gambarPin(); }
      salahPin = 0;
      if (Q.mode === 'lama') { Q.mode = 'buat'; return gambarPin(); }
      if (Q.mode === 'matikan') { await atur({ pin_saldo: 'mati' }); terbuka = false; return selesaiPin('Kunci dimatikan. Saldo Tabungan selalu terlihat.'); }
      bukaSaldo(); selesaiPin();
    } finally { if (Q) Q.sibuk = false; }
  }
  async function lupaPin(f) {
    const k = Data.ambilKode(f.link.value);
    if (!k || k !== Data.kode) { $('.galat', f).textContent = 'Link tidak cocok. Salin seluruh link pribadi Money Mom.'; return; }
    await atur({ pin_saldo: '' }); terbuka = false; hanya('beranda', 'laporan', 'profil');
    Q.mode = 'buat'; Q.galat = ''; Q.isi = ''; gambarPin(); pesan('PIN lama dihapus. Buat PIN baru.');
  }
  addEventListener('keydown', (e) => { if (V.lap !== 'pin' || !Q || Q.mode === 'lupa') return; if (/^\d$/.test(e.key)) { e.preventDefault(); ketikPin(e.key); } else if (e.key === 'Backspace') { e.preventDefault(); AKSI.pinHapus(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) kunciLagi(); });
  const AKSI = {
    sub: (b) => { P.sub = b.dataset.nilai; P.banyak = 60; P.cari.laporan = ''; hanya('laporan'); $('#hal-laporan').scrollTop = 0; },
    lihatJual: () => { P.sub = 'jual'; P.bulan = hariIni().slice(0, 7); ['beranda', 'laporan'].forEach((t) => kotor.add(t)); if (V.tab === 'laporan') { gambar('laporan'); $('#hal-laporan').scrollTop = 0; } else ke('laporan'); nanti(); },
    pilihBulan: (b) => { P.bulan = P.bulan === b.dataset.nilai ? 'semua' : b.dataset.nilai; hanya('beranda', 'laporan'); },
    rekapJual: (b) => { S = { jenis: b.dataset.jenis, nilai: b.dataset.nilai }; buka('jual'); },
    tab: (b) => ke(b.dataset.nilai), pilih: () => { F = null; buka('pilih'); }, tutup: (b) => { if (b && b.id === 'tirai' && !LEMBAR[V.lap]) return; tutup(); },
    selesai: () => { if (P.cari.baru) { P.cari.baru = ''; kotor.add('baru'); } V = { tab: 'baru', lap: null, d: V.d }; history.replaceState(V, ''); $('#hal-baru').scrollTop = 0; tampil(); },
    dompet: (b) => { P.dompet = b.dataset.nilai; P.banyak = 60; hanya('beranda', 'laporan'); }, jenis: (b) => { P.jenis = b.dataset.nilai; hanya('beranda', 'laporan'); },
    orang: (b) => { P.orang = P.orang === b.dataset.nilai ? null : b.dataset.nilai; hanya('hutang'); }, tabHutang: (b) => { P.tabHutang = b.dataset.nilai; hanya('hutang'); },
    centang: (b) => { const i = b.dataset.nilai; P.centang[P.centang.has(i) ? 'delete' : 'add'](i); hanya('hutang'); }, lagi: () => { P.banyak += 100; hanya('hutang', 'laporan', 'baru'); },
    hapusCari: (b) => { const t = b.dataset.nilai, i = $(`[data-cari="${t}"]`); P.cari[t] = i.value = ''; P.banyak = 60; i.focus(); gambarDaftar(t); },
    buka: (b) => { const l = b.dataset.nilai; F = formBaru(l === 'catat' ? { jenis: b.dataset.jenis } : l === 'pulsa' ? { dompet: modalAwal(), tujuan: terimaAwal() } : l === 'pindah' ? { tujuan: (Data.dompet().find((d) => d.id !== dompetAktif()) || {}).id || '' } : {}); buka(l); },
    bayar: (b) => bukaBayar([b.dataset.nilai]), bayarBanyak: () => bukaBayar([...P.centang]), bayarOrang: (b) => bukaBayar(hutangOrang(b.dataset.nilai).map((h) => h.id)),
    centangGrup: (b) => { const ids = hutangOrang(b.dataset.nilai).map((h) => h.id), semua = ids.every((i) => P.centang.has(i)); ids.forEach((i) => P.centang[semua ? 'delete' : 'add'](i)); hanya('hutang'); },
    bukaGrup: (b) => { const k = b.dataset.nilai; P.grupBuka[P.grupBuka.has(k) ? 'delete' : 'add'](k); hanya('hutang'); },
    async buatTunai(b) {
      const id = Data.buatId('d'), k = b.dataset.kunci;
      try { await kirim({ Dompet: [{ id, nama: 'Tunai', saldo_awal: 0, urutan: 1 + Math.max(0, ...Object.values(Data.tabel('Dompet')).map((x) => x.urutan)), aktif: true }] }); } catch (e) { return galat(e.message); }
      F[k] = id; buka(V.lap); pesan('Dompet Tunai dibuat. Isi saldo awalnya di Profil > Dompet.');
    },
    rinci: (b) => { R = { id: b.dataset.nilai, yakin: false }; buka('rinci'); }, mintaHapus: () => { R.yakin = true; buka('rinci'); }, batalHapus: () => { R.yakin = false; buka('rinci'); }, hapus,
    ubah() {
      const x = Data.tabel('Transaksi')[R.id], r = x.ref_id, dasar = { edit: r, tanggal: x.tanggal, dompet: x.dompet_id, nominal: x.nominal, fotoId: x.foto_id };
      if (x.sumber === 'PULSA') { const p = Data.tabel('PenjualanPulsa')[r], a = Data.tabel('Transaksi')[r], m = Data.tabel('Transaksi')[r + 'm']; F = formBaru(Object.assign(dasar, { dompet: a.dompet_id, tujuan: m ? m.dompet_id : terimaAwal(), produk: produk(p), pelanggan: p.pelanggan, modal: p.modal, jual: p.harga_jual, cara: p.cara_bayar })); return buka('pulsa'); }
      if (x.sumber === 'BAYAR_HUTANG') { const p = Data.tabel('Pembayaran')[r]; F = formBaru(Object.assign(dasar, { hutang: [p.hutang_id], lama: p.nominal })); return buka('bayar'); }
      if (x.sumber === 'PINDAH') { const a = Data.tabel('Transaksi')[r], m = Data.tabel('Transaksi')[r + 'm']; F = formBaru(Object.assign(dasar, { dompet: a.dompet_id, tujuan: m.dompet_id, catatan: a.catatan.split(', ').slice(1).join(', ') })); return buka('pindah'); }
      F = formBaru(Object.assign(dasar, { jenis: x.jenis, kat: x.kategori_id, catatan: x.catatan, tanda: (Data.tabel('Hutang')[r] || {}).tipe || '' })); buka('catat');
    },
    isi: (b) => { F[b.dataset.kunci] = b.dataset.nilai; ubahPilihan(b); $('#layar .galat').textContent = ''; segarkanForm(); },
    saran: (b) => { F.pelanggan = b.dataset.nilai; $('#layar [data-kunci=pelanggan]').value = F.pelanggan; },
    tukar: () => { [F.dompet, F.tujuan] = [F.tujuan, F.dompet]; ['dompet', 'tujuan'].forEach((k) => $$(`#layar [data-kunci="${k}"]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.nilai === F[k]))); segarkanForm(); },
    tema: (b) => atur({ tema: b.dataset.nilai }), avatar: (b) => atur({ avatar: b.dataset.nilai, foto_profil: '' }), pdf: unduhPdf,
    kelola: (b) => { K = { tabel: b.dataset.tabel, id: b.dataset.nilai || '', jenis: b.dataset.jenis || '' }; if (K.tabel === 'Kategori') { const k = Data.tabel('Kategori')[K.id], u = k && rupa(k); if (k) K.jenis = k.jenis; K.ikon = u ? u.ikon : IKON_AWAL[K.jenis]; K.warna = u ? u.warna : PILIH_WARNA[Data.kategori(K.jenis, true).length % PILIH_WARNA.length][0]; } buka('kelola'); },
    batalKelola: () => (K.kembali ? (F = K.kembali, buka(K.lap)) : tutup()),
    katBaru: () => { const j = V.lap === 'pulsa' ? 'PENJUALAN' : F.jenis; K = { tabel: 'Kategori', id: '', jenis: j, kembali: F, lap: V.lap, ikon: IKON_AWAL[j], warna: PILIH_WARNA[Data.kategori(j, true).length % PILIH_WARNA.length][0] }; buka('kelola'); },
    rupa: (b) => { K[b.dataset.kunci] = b.dataset.nilai; ubahPilihan(b); if (b.dataset.kunci === 'warna') $('.pilih-ikon').style.setProperty('--ini', K.warna); },
    async hapusKat() { try { await kirim({ Kategori: [{ id: K.id, dihapus: new Date().toISOString() }] }); tutup(); pesan('Kategori sudah dihapus.'); } catch (e) { galat(e.message); } },
    async aktif() {
      const b = Data.tabel(K.tabel)[K.id];
      if (K.tabel === 'Dompet' && b.aktif && Data.dompet().length < 2) return galat('Minimal harus ada satu dompet aktif.');
      if (K.tabel === 'Dompet' && b.aktif && Data.h().saldo[b.id]) return galat('Saldonya masih ada. Pindahkan dulu ke dompet lain.');
      try { await kirim({ [K.tabel]: [{ id: b.id, aktif: !b.aktif }] }); tutup(); } catch (e) { galat(e.message); }
    },
    intip() {
      if (terbuka) return kunciLagi();
      if (!pinSaldo() && vServer < 4) { bukaSaldo(); return pesan('Perbarui Kode.gs ke versi 4 supaya PIN bisa dibuat.'); }
      Q = { mode: pinSaldo() ? 'buka' : 'buat', isi: '', galat: '', kembali: V.lap && F && $('#layar.buka') ? { lap: V.lap, F } : null }; buka('pin');
    },
    pinMulai: (b) => { if (vServer < 4) return pesan('Kode.gs di Google perlu diperbarui ke versi 4 dulu.'); Q = { mode: b.dataset.nilai, isi: '', galat: '' }; buka('pin'); },
    pinMode: (b) => { if (b.dataset.nilai === 'lupa') Q.sebelum = Q.mode; Q.mode = b.dataset.nilai; Q.isi = ''; Q.galat = ''; gambarPin(); },
    pinAngka: (b) => ketikPin(b.dataset.nilai), pinHapus: () => { if (Q.sibuk) return; Q.isi = Q.isi.slice(0, -1); Q.galat = ''; gambarPin(); },
    sinkron: () => { if (Data.keadaan === 'kode') return tampilPenutup(); Data.sinkron(); pesan(Data.tunggu ? 'Mengirim catatan...' : 'Memeriksa data terbaru...'); }
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-aksi]'); if (b) AKSI[b.dataset.aksi](b); });
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, n = f.dataset.form;
    if (n === 'catatan') simpanCatatan(); else if (n === 'kelola') simpanKelola(f); else if (n === 'awal') simpanAwal(f);
    else if (n === 'lupaPin') lupaPin(f);
    else if (n === 'kode') { const k = Data.ambilKode(f.kode.value); if (!k) { $('.galat', f).textContent = 'Link belum lengkap. Salin seluruh link pribadi.'; return; } Data.pasangKode(k); penutup = ''; tampilPenutup(); Data.sinkron(); }
  });
  let tungguCari = 0;
  document.addEventListener('focusout', (e) => { const t = e.target.dataset && e.target.dataset.cari; if (t) setTimeout(() => { if (tertunda.has(t) && !sedangCari(t)) { tertunda.delete(t); hanya(t); } }, 350); });
  document.addEventListener('input', (e) => {
    const i = e.target;
    if (i.dataset.cari) { const t = i.dataset.cari; P.cari[t] = i.value; P.banyak = 60; clearTimeout(tungguCari); tungguCari = setTimeout(() => gambarDaftar(t), 110); return; }
    if ('uang' in i.dataset) {
      const kanan = i.value.slice(i.selectionEnd).replace(/\D/g, '').length, n = angka(i.value), nol = 'nol' in i.dataset && /\d/.test(i.value), t = n || nol ? titik(n) : '';
      if (i.value !== t) { i.value = t; let p = t.length, k = kanan; while (p > 0 && k > 0) { if (/\d/.test(t[--p])) k--; } i.setSelectionRange(p, p); }
      if (F && i.dataset.kunci) F[i.dataset.kunci] = 'nol' in i.dataset && !nol ? '' : n;
    } else if (F && i.dataset.kunci) F[i.dataset.kunci] = i.value;
    if (F && i.dataset.kunci) { $('#layar .galat').textContent = ''; segarkanForm(); }
  });
  document.addEventListener('change', async (e) => {
    const i = e.target, u = i.dataset.ubah;
    if (u === 'bulan') { P.bulan = i.value; P.banyak = 60; hanya('beranda', 'laporan'); }
    if (u === 'nama') atur({ nama: i.value.trim() || 'Momi' });
    if ((u === 'foto' || u === 'fotoProfil') && i.files[0]) {
      const f = F, label = i.previousElementSibling;
      try {
        if (u === 'foto') label.textContent = 'Mengecilkan foto...';
        const isi = await kecilkan(i.files[0], u === 'fotoProfil'), id = Data.buatId('foto');
        if (u === 'fotoProfil') { fotoProfil = isi; fotoProfilId = id; await atur({ foto_profil: id }, { id, isi, jenis: 'profil' }); } else { f.foto = { id, isi, jenis: V.lap === 'bayar' ? 'bukti' : 'struk' }; f.fotoId = id; label.textContent = 'Foto siap disimpan'; }
      } catch (x) { if (u === 'foto') { label.textContent = 'Pilih foto lain'; galat(x.message); } else pesan(x.message); }
    }
  });
  // Papan ketik HP kadang menggeser wadah utama; kembalikan ke tempatnya
  $('#app').addEventListener('scroll', (e) => { if (e.target.id === 'app') e.target.scrollTop = e.target.scrollLeft = 0; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.cari) { e.target.blur(); return; } if (e.key === 'Escape') tutup(); });

  /* ---------- Layar penutup: memuat, link, dan pemakaian pertama ---------- */
  let penutup = null;
  function tampilPenutup() {
    const belumUrl = !/^https?:\/\//.test(Data.url), n = belumUrl ? 'url' : !Data.kode || Data.keadaan === 'kode' ? 'kode' : !Data.ada ? (Data.keadaan === 'gagal' || Data.keadaan === 'luring' ? 'putus' : 'muat') : Data.atur('siap') !== '1' ? 'awal' : '';
    if (n === penutup) return;
    penutup = n;
    const e = $('#penutup'), gbr = '<img src="img/momi_lavender.webp" alt="" width="170" height="170">';
    e.classList.toggle('buka', !!n); $('#halaman').inert = !!n; if (n) $('#menu').inert = true; else $('#menu').inert = !!V.lap;
    const isi = {
      url: `${gbr}<h1>Belum disambungkan</h1><p>Isi alamat Web App Google Apps Script di file <b>js/config.js</b>, lalu unggah ulang ke GitHub.</p>`,
      kode: `${gbr}<h1>Buka dengan link pribadi</h1><p>${Data.keadaan === 'kode' ? 'Link yang dipakai tidak dikenali. Tempel link pribadi yang terbaru.' : 'Tempel link pribadi Money Mom di sini. Cukup sekali untuk HP ini.'}</p><form data-form="kode" novalidate><label>Link pribadi<input type="text" name="kode" autocomplete="off" autocapitalize="off" spellcheck="false"></label><p class="galat" role="alert"></p><button type="submit" class="utama">Buka</button></form>`,
      muat: `${gbr}<h1>Money Mom</h1><p>Menyiapkan catatan...</p><div class="putar"></div>`,
      putus: `${gbr}<h1>Belum tersambung</h1><p>Periksa internet. Aplikasi akan mencoba lagi otomatis.</p><button type="button" class="utama" data-aksi="sinkron">Coba lagi</button>`,
      awal: `${gbr}<h1>Halo!</h1><p>Isi sekali saja untuk memulai.</p><form data-form="awal" novalidate><label>Nama panggilan<input type="text" name="nama" maxlength="14" value="Momi" autocomplete="off"></label>${Data.dompet().map((d) => `<label>Saldo ${esc(d.nama)} sekarang<input type="text" inputmode="numeric" data-uang name="s_${d.id}" placeholder="0" autocomplete="off"></label>`).join('')}<p class="galat" role="alert"></p><button type="submit" class="utama">Mulai</button></form>`
    };
    if (n) e.innerHTML = isi[n];
  }
  async function simpanAwal(f) {
    try { await kirim({ Dompet: Data.dompet().map((d) => ({ id: d.id, saldo_awal: angka(f['s_' + d.id].value) })), Pengaturan: [{ id: 'nama', nilai: f.nama.value.trim() || 'Momi' }, { id: 'siap', nilai: '1' }] }); } catch (e) { $('.galat', f).textContent = e.message; }
  }

  /* ---------- Menggambar ulang ---------- */
  const santai = window.requestIdleCallback || ((f) => setTimeout(f, 60));
  function nanti() { santai(() => { const t = [...kotor][0]; if (t) { gambar(t); nanti(); } }); }
  function segar() {
    const a = document.activeElement, nm = a && a.dataset && a.dataset.ubah === 'nama';
    kotor = new Set(TAB.filter((t) => !(nm && t === 'profil')));
    pasangTema(); gambarMenu(); tandaiMenu(); tampilPenutup(); gambar(V.tab); nanti();
  }
  function segarStatus() {
    const s = $('#status'), n = Data.tunggu, k = Data.keadaan, p = $('#status-sukses'), i = $('#info-data');
    const t = k === 'kode' ? 'Link pribadi tidak dikenali' : (k === 'luring' || k === 'gagal') && (n || k === 'luring') ? (n ? `${n} catatan menunggu internet` : 'Sedang tanpa internet') : '';
    s.hidden = !t || V.lap === 'sukses'; s.textContent = t;
    if (p) p.textContent = statusSukses(); if (i) i.textContent = infoData();
    tampilPenutup();
  }
  Data.pendengar.data = () => { muatProfil(); segar(); };
  Data.pendengar.status = segarStatus;
  /* Data dari versi lama: tambahkan kategori penjualan dan pindahkan catatan pulsa ke kategori baru, sekali saja */
  let menanam = false;
  async function tanam() {
    if (menanam || !Data.ada || Data.tabel('Kategori').k_jual) return;
    menanam = true;
    const k = (id, nama, jenis, urutan, ikon, warna) => ({ id, nama, jenis, urutan, aktif: true, ikon, warna }), w = new Date().toISOString(), tx = Object.values(Data.tabel('Transaksi'));
    const isi = { Kategori: [k('k_jual', 'Modal Penjualan', 'KELUAR', 90, 'Toko', '#C99A6B'), k('m_jual', 'Penjualan', 'MASUK', 90, 'Toko', '#4FB3A9'), k('j_pulsa', 'Pulsa', 'PENJUALAN', 1, 'Pulsa', '#F2B84B'), k('j_pln', 'PLN', 'PENJUALAN', 2, 'Listrik', '#F0935A'), k('j_pdam', 'PDAM', 'PENJUALAN', 3, 'Air', '#62A5E3'), k('j_telkom', 'Telkom', 'PENJUALAN', 4, 'Internet', '#EE8AA3')] };
    const otomatis = (x) => x.sumber === 'PULSA' || (x.sumber === 'BAYAR_HUTANG' && x.kategori_id);
    isi.Transaksi = tx.filter(otomatis).map((x) => ({ id: x.id, kategori_id: x.jenis === 'KELUAR' ? 'k_jual' : 'm_jual' }));
    if (Data.tabel('Kategori').m_pulsa && !tx.some((x) => x.kategori_id === 'm_pulsa' && !otomatis(x))) isi.Kategori.push({ id: 'm_pulsa', dihapus: w });
    try { await kirim(isi); } catch (e) { pesan(e.message); } finally { menanam = false; }
  }
  /* Dompet Tunai dibuat sekali untuk menampung uang cash dari pelanggan */
  let buatTunaiJalan = false;
  async function pastikanTunai() {
    if (buatTunaiJalan || !Data.ada || Data.tabel('Dompet').tunai || Data.dompet(true).some((d) => /^(tunai|cash)$/i.test(d.nama.trim()))) return;
    buatTunaiJalan = true;
    try { await kirim({ Dompet: [{ id: 'tunai', nama: 'Tunai', saldo_awal: 0, urutan: 1 + Math.max(0, ...Object.values(Data.tabel('Dompet')).map((x) => x.urutan)), aktif: true }] }); } catch (e) { /* dicoba lagi saat data berikutnya masuk */ } finally { buatTunaiJalan = false; }
  }
  Data.pendengar.versi = (v) => { vServer = v; pastikanTunai(); if (v >= 3) tanam(); if (v < 4 && !segarStatus.v) { segarStatus.v = 1; pesan('Kode.gs di Google belum versi 4. Terbitkan ulang dulu.'); } };
  Data.pendengar.tolak = (m) => pesan('Satu catatan ditolak: ' + m);

  (async () => {
    await Data.mulai();
    // iPhone: ikon layar utama dibuat dari alamat yang sedang dibuka, jadi link pribadinya ikut tersimpan
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (!ios) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.append(l); }
    else if (Data.kode && !location.hash) history.replaceState(null, '', '#k=' + Data.kode);
    history.replaceState(V, '');
    muatProfil(); pasangTema(); gambarMenu(); tampilPenutup(); tampil(); nanti();
    document.body.classList.add('siap');
    Data.sinkron();
    if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  })();
})();
