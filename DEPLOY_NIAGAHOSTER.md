# Panduan Deploy Next.js + Prisma (SQLite) ke Hosting Niagahoster (cPanel / LiteSpeed)

Panduan ini merangkum langkah-langkah deploy proyek **webschool (SDN Sungapan)** ke shared hosting Niagahoster yang menggunakan **cPanel**, **CloudLinux Node.js Selector**, dan **LiteSpeed Web Server**.

---

## 1. Struktur Folder & Spesifikasi Lingkungan

- **Folder Aplikasi (Root):** `/home/<username>/sdnsungapan` *(di luar `public_html`)*
- **Folder Subdomain (DocumentRoot):** `/home/<username>/public_html/sdnsungapan.klinikhanenda.id`
- **Versi Node.js Hosting:** `20.20.2`
  - Next.js `16.5.3` mensyaratkan `node >= 20.9.0`, sehingga Node 20 di hosting aman digunakan.
  - Peringatan `npm warn EBADENGINE` (`hashery`, `hookified`, `qified`) hanya berasal dari `eslint` (`devDependencies`) dan tidak memengaruhi aplikasi saat berjalan di production.

---

## 2. Build di Komputer Lokal (macOS)

Server shared hosting menggunakan `GLIBC` versi lama (`< 2.29`), sehingga binary native `@next/swc-linux-x64-gnu` tidak dapat berjalan dan Turbopack tidak mendukung build dalam mode WASM. Oleh karena itu, proses `build` dilakukan di komputer lokal:

1. Jalankan build production di lokal:
   ```bash
   npm run build
   ```
2. Compress folder `.next` menjadi `next.zip` untuk mempercepat proses upload:
   ```bash
   zip -r next.zip .next
   ```
   *(Tips Finder macOS: tekan `Command (⌘) + Shift + .` untuk menampilkan file/folder tersembunyi seperti `.next` dan `.env`.)*

---

## 3. Setup Aplikasi di cPanel (Setup Node.js App)

1. Pastikan subdomain sudah terdaftar di menu **Domains** cPanel dengan DocumentRoot `/home/<username>/public_html/sdnsungapan.klinikhanenda.id`.
2. Buka menu **Setup Node.js App** dan atur:
   - **Node.js version:** `20.20.2`
   - **Application mode:** `Production`
   - **Application root:** `sdnsungapan`
   - **Application startup file:** `server.js`
3. Pastikan file `.htaccess` tersedia di dalam folder subdomain (`/home/<username>/public_html/sdnsungapan.klinikhanenda.id/.htaccess`). Jika file `.htaccess` terhapus, CloudLinux akan memunculkan `FileNotFoundError` saat Stop/Restart.

---

## 4. Upload File & Install Dependensi Production

1. Upload seluruh file proyek (kecuali `node_modules` dan `.next` lama), file `.env`, serta `next.zip` ke `/home/<username>/sdnsungapan/`.
2. Jika sudah ada folder `.next` lama di hosting, **hapus/kosongkan terlebih dahulu** sebelum mengekstrak `next.zip`.
3. Ekstrak `next.zip` di `/home/<username>/sdnsungapan/` lalu hapus file `next.zip`.
4. Buka **Terminal cPanel**, masuk ke virtual environment Node.js aplikasi (contoh: `source /home/<username>/nodevenv/sdnsungapan/20/bin/activate && cd ~/sdnsungapan`), lalu install dependensi tanpa `devDependencies`:
   ```bash
   npm install --omit=dev
   ```

---

## 5. Konfigurasi `.env` dan `server.js` di Hosting

Di dalam worker LiteSpeed (`lsnode`), `process.cwd()` dan resolusi path relatif `./dev.db` dapat mengarah ke lokasi lain. Gunakan **path absolut** untuk `DATABASE_URL` serta batasi jumlah thread untuk Prisma Engine.

1. Ubah `DATABASE_URL` di `~/sdnsungapan/.env` menjadi path absolut:
   ```env
   DATABASE_URL="file:/home/<username>/sdnsungapan/prisma/dev.db"
   ```
   *(Atau lewat terminal: `sed -i 's|^DATABASE_URL=.*|DATABASE_URL="file:/home/<username>/sdnsungapan/prisma/dev.db"|' ~/sdnsungapan/.env`)*

2. Sesuaikan `~/sdnsungapan/server.js` di server hosting:
   ```js
   /* eslint-disable @typescript-eslint/no-require-imports */
   process.chdir(__dirname);
   process.env.DATABASE_URL = "file:/home/<username>/sdnsungapan/prisma/dev.db";
   process.env.RAYON_NUM_THREADS = process.env.RAYON_NUM_THREADS || "1";
   process.env.TOKIO_WORKER_THREADS = process.env.TOKIO_WORKER_THREADS || "1";
   process.env.UV_THREADPOOL_SIZE = process.env.UV_THREADPOOL_SIZE || "1";

   const { createServer } = require("http");
   const { parse } = require("url");
   const next = require("next");

   const port = parseInt(process.env.PORT || "3000", 10);
   const dev = false;
   const app = next({ dev, dir: __dirname });
   const handle = app.getRequestHandler();

   app.prepare().then(() => {
     createServer((req, res) => {
       const parsedUrl = parse(req.url, true);
       handle(req, res, parsedUrl);
     }).listen(port, () => {
       console.log(`> Ready on port ${port}`);
     });
   });
   ```

---

## 6. Sinkronisasi Database & Seed (Prisma SQLite)

1. Pastikan aplikasi di **Setup Node.js App** dalam kondisi **Stopped** agar `dev.db` tidak terkunci.
2. Jalankan `prisma db push` dengan pembatasan thread (agar tidak *hang* akibat limit `NPROC`/RAM CloudLinux):
   ```bash
   RAYON_NUM_THREADS=1 TOKIO_WORKER_THREADS=1 ./node_modules/.bin/prisma db push
   ```
3. Jalankan seed data awal (termasuk pembuatan akun admin default `admin` / `sdnsungapan2026`):
   ```bash
   node prisma/seed.mjs
   ```
   > **Alternatif:** Jika `prisma db push` tetap mentok di limit server, jalankan `npx prisma db push` dan `node prisma/seed.mjs` di komputer lokal lalu upload file `prisma/dev.db` ke `~/sdnsungapan/prisma/dev.db`.

---

## 7. Konfigurasi `.htaccess` Subdomain & Menjalankan Aplikasi

1. Periksa `/home/<username>/public_html/sdnsungapan.klinikhanenda.id/.htaccess`. Pastikan nilai `PassengerBaseURI` adalah `"/"` (bukan `"/sdnsungapan.klinikhanenda.id"`):
   ```apache
   PassengerBaseURI "/"
   ```
   Jika sebelumnya terisi nama subdomain (karena subdomain tidak muncul di dropdown *Application URL* cPanel), perbaiki dengan:
   ```bash
   sed -i 's|PassengerBaseURI "/sdnsungapan.klinikhanenda.id"|PassengerBaseURI "/"|' ~/public_html/sdnsungapan.klinikhanenda.id/.htaccess
   ```
   > **Penting:** Jika `.htaccess` diedit manual seperti ini, **jangan klik SAVE / STOP / START** di Setup Node.js App cPanel agar cPanel tidak menimpa balik isi `.htaccess`.

2. Restart aplikasi LiteSpeed lewat terminal:
   ```bash
   pkill -u <username> -f "lsnode" || true
   mkdir -p ~/sdnsungapan/tmp && touch ~/sdnsungapan/tmp/restart.txt
   ```
   *(Peringatan `LiteSpeed applies application restarts through restart.txt` di cPanel adalah hal normal; LiteSpeed akan menyalakan aplikasi saat ada request pertama masuk.)*

3. Akses website dan CMS melalui **HTTPS** (`https://sdnsungapan.klinikhanenda.id/admin/login`), karena cookie sesi login (`sdn_cms_session`) memakai flag `secure: true` pada mode production.

---

## 8. Ringkasan Update Rutin (Setelah Ada Perubahan Kode)

1. Di lokal: `npm run build` → `zip -r next.zip .next`.
2. Upload file yang berubah dan `next.zip` ke `~/sdnsungapan/`. *(Jangan menimpa `~/sdnsungapan/server.js` dan `~/sdnsungapan/.env` yang sudah disesuaikan untuk hosting, serta jangan menimpa `prisma/dev.db` jika tidak ingin data berubah.)*
3. Di hosting: hapus `.next` lama → ekstrak `next.zip` → hapus `next.zip`.
4. Jika ada perubahan `schema.prisma`:
   ```bash
   RAYON_NUM_THREADS=1 TOKIO_WORKER_THREADS=1 ./node_modules/.bin/prisma db push
   ```
5. Restart proses `lsnode`:
   ```bash
   pkill -u <username> -f "lsnode" || true
   mkdir -p ~/sdnsungapan/tmp && touch ~/sdnsungapan/tmp/restart.txt
   ```

---

## 9. Troubleshooting Cepat

| Gejala | Penyebab Umum | Solusi |
| :--- | :--- | :--- |
| **403 Forbidden** | `.htaccess` di folder subdomain kosong atau `PassengerBaseURI` bukan `"/"` | Pastikan blok Passenger ada di `.htaccess` dengan `PassengerBaseURI "/"` |
| **404 Not Found (LiteSpeed)** | `.htaccess` tertimpa saat klik Stop/Start/Save di cPanel | Perbaiki `PassengerBaseURI "/"` di `.htaccess` lalu restart via `restart.txt` |
| **Login CMS Error 500** (`AdminUser does not exist`) | `lsnode` membaca path relatif `dev.db` yang salah atau `seed.mjs` belum jalan | Pakai path absolut `file:/home/<username>/sdnsungapan/prisma/dev.db` di `.env` & `server.js`, jalankan `node prisma/seed.mjs`, lalu restart `lsnode` |
| **Login redirect balik ke `/admin/login`** | Mengakses lewat `http://` (bukan `https://`) | Gunakan `https://` karena cookie `sdn_cms_session` memakai `secure: true` |
