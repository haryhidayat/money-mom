# Panduan Pemasangan Money Mom

Kerjakan berurutan dari komputer. Perkiraan waktunya 20 sampai 30 menit.

| Berkas | Untuk apa |
|---|---|
| `Kode.gs` | Ditempel ke Google Apps Script |
| `money-mom.zip` | Tampilan aplikasi, diunggah ke GitHub |

> **Penting:** link pribadi yang muncul di Langkah 1 adalah kunci data keuangan. Jangan diunggah ke GitHub, dan tutupi bila mengirim tangkapan layar.

---

## Langkah 1. Siapkan Google Apps Script

1. Buka https://script.google.com, lalu klik **New project**. Beri nama `Money Mom`.
2. Hapus isi `Code.gs`, tempel seluruh isi `Kode.gs`, lalu tekan **Ctrl+S**.
3. Di pilihan fungsi bagian atas, pilih **setupAppEnvironment**, lalu klik **Run**.
4. Klik **Review permissions** dan pilih akun Google. Bila muncul "Google hasn't verified this app", klik **Advanced**, lalu **Go to Money Mom (unsafe)**, lalu **Allow**. Peringatan ini wajar karena aplikasinya buatan sendiri.
5. Di **Execution log** muncul **LINK PRIBADI**. Salin ke tempat aman, misalnya catatan pribadi. Link ini hanya tampil sekali.

Bentuknya: `https://haryhidayat.github.io/money-mom/#k=XXXXXXXX`

Folder `Money Mom` berisi database sekarang sudah ada di Google Drive.

## Langkah 2. Terbitkan Web App

1. Klik **Deploy**, lalu **New deployment**.
2. Klik ikon gerigi dan pilih **Web app**.
3. Isi **Execute as: Me** dan **Who has access: Anyone**.
4. Klik **Deploy**, lalu salin **Web app URL** yang berakhiran `/exec`.

Untuk mengecek, buka URL itu di browser. Hasil yang benar: `{"success":true,"message":"Money Mom aktif.","versi":3}`

"Anyone" diperlukan supaya aplikasi bisa tersambung. Data tetap hanya terbuka dengan link pribadi.

## Langkah 3. Siapkan folder tampilan

1. Klik kanan `money-mom.zip`, lalu **Extract All**.
2. Buka folder hasilnya. `index.html` harus langsung terlihat, bersama folder `css`, `js`, `img`, dan `font`. Bila tidak, masuk satu folder lagi.
3. Alamat Web App sudah terisi di `js\config.js`. Bagian ini hanya diubah bila URL `/exec` berganti.

## Langkah 4. Unggah ke GitHub

1. Di folder yang berisi `index.html`, klik kolom alamat File Explorer, ketik `powershell`, lalu Enter.
2. Pastikan berada di folder yang benar:

```powershell
dir
```

`index.html` harus terlihat di daftar. Bila tidak, jangan lanjut.

3. Jalankan satu per satu:

```powershell
git init
git add .
git commit -m "Money Mom versi pertama"
git branch -M main
git remote add origin https://github.com/haryhidayat/money-mom.git
git push -u origin main
```

Bila diminta masuk, ikuti jendela browser yang muncul. Bila yang diminta password di terminal, pakai Personal Access Token, bukan password GitHub. Tulisan yang ditempel memang tidak terlihat.

## Langkah 5. Nyalakan GitHub Pages

1. Buka https://github.com/haryhidayat/money-mom/settings/pages
2. **Source:** Deploy from a branch. **Branch:** `main` dan `/ (root)`. Klik **Save**.
3. Tunggu 1 sampai 2 menit, lalu pastikan **Enforce HTTPS** tercentang.

## Langkah 6. Pasang di HP istri

Kirim link pribadi ke HP istri, lalu:

- **Android (Chrome):** buka link, ketuk titik tiga, pilih **Tambahkan ke layar utama** atau **Instal aplikasi**.
- **iPhone (Safari):** buka link, ketuk tombol Bagikan, pilih **Tambah ke Layar Utama**. Lakukan ini sebelum mulai mencatat, lalu selalu buka dari ikonnya.

Saat pertama dibuka, isi nama panggilan serta saldo DANA dan Tabungan sekarang.

Bila nanti memasukkan catatan lama, saldo ikut berubah. Samakan lagi lewat **+ > Sesuaikan Saldo**.

## Langkah 7. Uji sebelum dipakai

1. Catat pengeluaran Rp1.000, lalu tunggu tulisan **Sudah masuk ke Google Sheets**.
2. Buka `Database Money Mom` di Google Drive, sheet **Transaksi**. Catatannya harus ada.
3. Coba **Laporan > Unduh PDF**.
4. Hapus catatan percobaan lewat **Baru Saja**.

---

## Memperbarui ke versi 3

Versi 3 menambah menu Penjualan (Pulsa, PLN, PDAM, Telkom) dan statistik penjualannya. Versi ini juga berisi semua fitur versi 2. Kerjakan Google dulu, baru GitHub.

1. Di Apps Script, ganti seluruh isi `Kode.gs` dengan yang baru, lalu **Ctrl+S**.
2. Jalankan `setupAppEnvironment` sekali lagi. Data dan link pribadi tidak berubah.
3. **Deploy > Manage deployments > ikon pensil > Version: New version > Deploy**.
4. Buka URL `/exec`. Harus ada tulisan `"versi":3`.
5. Salin isi `money-mom.zip` yang baru ke folder proyek lama dan pilih **Replace**, lalu `git add .`, `git commit -m "Versi 3"`, dan `git push`.

Catatan pulsa yang lama dipindahkan otomatis ke Penjualan saat aplikasi pertama dibuka. Saldo tidak berubah.

## Mengubah aplikasi nanti

**Tampilan:** ubah filenya, lalu dari folder yang sama:

```powershell
git add .
git commit -m "Perbarui tampilan"
git push
```

Tunggu 1 sampai 2 menit, lalu tutup dan buka aplikasi **dua kali**. Pembukaan pertama mengambil versi baru, yang kedua memakainya.

**Kode.gs:** tempel kode baru, simpan, lalu **Deploy > Manage deployments > ikon pensil > Version: New version > Deploy**. Cara ini menjaga URL tetap sama. Jangan memakai New deployment lagi.

## Bila ada masalah

| Yang terlihat | Penyebab dan cara mengatasi |
|---|---|
| Halaman 404 | Tunggu 2 menit. Bila tetap, pastikan `index.html` terlihat langsung di halaman depan repo |
| "Belum disambungkan" | `js/config.js` belum diisi. Isi, lalu push ulang |
| "Link pribadi tidak dikenali" | Pakai link lengkap dari Langkah 1. Bila hilang, jalankan fungsi `gantiKode` di Apps Script untuk membuat yang baru |
| "Belum tersambung" padahal internet ada | Cek akses Web App sudah **Anyone**, dan URL di `config.js` berakhiran `/exec` |
| "... catatan menunggu internet" | Catatan aman di HP dan terkirim sendiri saat tersambung. Jangan menghapus data browser sebelum pesan ini hilang |
| `remote origin already exists` | Jalankan `git remote set-url origin https://github.com/haryhidayat/money-mom.git` |

## Menjaga data

- Bila link tersebar, jalankan `gantiKode` di Apps Script. Link lama langsung mati, lalu buka link baru di HP istri.
- Jangan membagikan spreadsheet database, dan jangan menambah editor di proyek Apps Script.
- Jangan mengubah judul kolom atau kolom `id` di spreadsheet.
- Salinan database dibuat otomatis setiap tanggal 1 di folder `Cadangan`, sebanyak 6 salinan terakhir.
