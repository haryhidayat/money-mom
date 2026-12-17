/* Pembuat PDF kecil (A4, Helvetica) supaya laporan bisa diunduh tanpa internet */
'use strict';
const Pdf = (() => {
  // Lebar huruf Helvetica, kode 32 sampai 126
  const L = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  const bersih = (s) => String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7e]/g, '?');
  const lebar = (s, u) => { let n = 0; for (const c of s) n += L[c.charCodeAt(0) - 32]; return n * u / 1000; };
  const potong = (s, u, maks) => { s = bersih(s); if (lebar(s, u) <= maks) return s; while (s && lebar(s + '...', u) > maks) s = s.slice(0, -1); return s + '...'; };
  const lolos = (s) => s.replace(/[\\()]/g, '\\$&');

  /* d = { judul, sub, ringkas:[[label,nilai]], kategori:[{judul, isi:[[nama,nominal,persen]]}], transaksi:[[tgl,ket,kat,masuk,keluar]] } */
  function buat(d) {
    const hal = []; let o, y;
    const teks = (s, x, yy, u, tebal, kanan, warna) => { s = bersih(s); if (kanan) x -= lebar(s, u) * (tebal ? 1.06 : 1); o.push(`${warna || '0.23 0.19 0.33'} rg BT /F${tebal ? 2 : 1} ${u} Tf ${x.toFixed(1)} ${yy.toFixed(1)} Td (${lolos(s)}) Tj ET`); };
    const kotak = (x, yy, w, t, w2) => o.push(`${w2} rg ${x} ${yy.toFixed(1)} ${w} ${t} re f`);
    const baru = () => { o = []; hal.push(o); y = 790; };
    const butuh = (t) => { if (y - t < 50) { baru(); return true; } return false; };
    baru();
    teks(d.judul, 45, y, 20, true); y -= 18; teks(d.sub, 45, y, 10.5); y -= 24;
    d.ringkas.forEach((r) => { kotak(45, y - 6, 505, 19, '0.953 0.937 0.988'); teks(r[0], 53, y, 10.5); teks(r[1], 542, y, 10.5, true, true); y -= 21; });
    d.kategori.forEach((k) => {
      if (!k.isi.length) return;
      y -= 12; butuh(50); teks(k.judul, 45, y, 13, true); y -= 18;
      k.isi.forEach((r) => { butuh(16); teks(potong(r[0], 10.5, 260), 53, y, 10.5); teks(r[1], 480, y, 10.5, false, true); teks(r[2], 542, y, 10.5, false, true); y -= 16; });
    });
    const kepala = () => { kotak(45, y - 6, 505, 19, '0.812 0.765 0.961'); teks('Tanggal', 53, y, 10, true); const n = d.kolom || ['Keterangan', 'Kategori', 'Masuk', 'Keluar']; teks(n[0], 115, y, 10, true); teks(n[1], 280, y, 10, true); teks(n[2], 460, y, 10, true, true); teks(n[3], 542, y, 10, true, true); y -= 20; };
    y -= 14; butuh(60); teks('Transaksi', 45, y, 13, true); y -= 20; kepala();
    if (!d.transaksi.length) teks('Belum ada transaksi.', 53, y, 10);
    d.transaksi.forEach((r) => { if (butuh(16)) kepala(); teks(r[0], 53, y, 9.5); teks(potong(r[1], 9.5, 158), 115, y, 9.5); teks(potong(r[2], 9.5, 95), 280, y, 9.5); teks(r[3], 460, y, 9.5, false, true); teks(r[4], 542, y, 9.5, false, true); y -= 16; });
    hal.forEach((h, i) => { o = h; teks(`Halaman ${i + 1} dari ${hal.length}`, 550, 28, 9, false, true, '0.42 0.39 0.51'); });

    const obj = ['<< /Type /Catalog /Pages 2 0 R >>', `<< /Type /Pages /Count ${hal.length} /Kids [${hal.map((_, i) => 5 + i * 2 + ' 0 R').join(' ')}] >>`,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];
    hal.forEach((h, i) => { const s = h.join('\n'); obj.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`, `<< /Length ${s.length} >>\nstream\n${s}\nendstream`); });
    let f = '%PDF-1.4\n'; const letak = [];
    obj.forEach((s, i) => { letak.push(f.length); f += `${i + 1} 0 obj\n${s}\nendobj\n`; });
    const x = f.length;
    f += `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n${letak.map((n) => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${obj.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
    return new Blob([f], { type: 'application/pdf' });
  }
  return { buat };
})();
