# StudyTrack

StudyTrack adalah aplikasi untuk mengelola tugas kuliah dan jadwal belajar. Frontend mengikuti wireframe StudyTrack pada lembar tugas, dengan latar putih hangat, tombol merah bata, dan navigasi Ringkasan, Tugas, Mata kuliah & kategori, serta Jadwal belajar.

## Menjalankan aplikasi

Prasyaratnya Node.js 22.9.0 atau lebih baru dan npm.

```sh
npm ci
cp .env.example .env
npm start
```

Buka [http://127.0.0.1:3000](http://127.0.0.1:3000), pilih **Daftar**, lalu buat akun lokal. Tambahkan satu mata kuliah, buat tugas untuk mata kuliah itu, kemudian pilih **Jadwalkan belajar** dari form Edit tugas. Ringkasan menghitung progres tugas dan menampilkan tenggat terdekat serta sesi hari ini.

## Struktur dan komunikasi HTTP

- `frontend/` berisi HTML, CSS, dan JavaScript. Browser mengakses API lewat `fetch`.
- `backend/server.js` menyajikan frontend dan REST API JSON pada origin yang sama.
- `backend/store.js` menyimpan akun, mata kuliah, tugas, dan sesi belajar ke `data/studytrack.json`. Folder data dibuat saat aplikasi dimulai, lalu berkas data ditulis saat perubahan pertama. Jalankan satu proses server per berkas data. Login ulang diperlukan setelah proses server dimulai ulang.

| Metode | Endpoint | Fungsi |
| --- | --- | --- |
| POST | `/api/register`, `/api/login`, `/api/logout` | Daftar, masuk, dan keluar |
| GET | `/api/me` | Mengambil profil pengguna yang sedang masuk |
| GET | `/api/dashboard` | Mengambil mata kuliah, tugas, dan jadwal untuk Ringkasan dan halaman pengguna |
| GET, POST | `/api/courses`, `/api/tasks`, `/api/sessions` | Mengambil daftar atau menambahkan data |
| PUT, DELETE | `/api/courses/:id`, `/api/tasks/:id`, `/api/sessions/:id` | Mengubah atau menghapus data |

Contoh alur HTTP saat menyimpan tugas. Frontend mengirim `POST /api/tasks` dengan JSON. Backend memvalidasi data, menyimpan tugas milik akun yang sedang aktif, dan mengembalikan `201 Created`. Frontend memuat ulang data dari `GET /api/dashboard` untuk menampilkan hasilnya.

## Frontend Vercel (Tugas 12)

Halaman `/about` memuat profil anggota kelompok dan dapat dibuka tanpa akun.
Untuk Vercel, impor repositori dari direktori root. Konfigurasi di
`vercel.json` menjalankan `npm run build` dan menerbitkan isi `dist/`.
Secara bawaan, build statis membuka Ringkasan dengan data contoh dan menyimpan
perubahan di browser pengunjung. Jalankan `npm start` untuk memakai API dan akun
lokal.

## Tugas 13 nomor 4

| Prinsip | Implementasi StudyTrack |
| --- | --- |
| Codebase | Satu repositori Git menyimpan `frontend/`, `backend/`, dan skrip build. Dari revisi yang sama, `npm start` menjalankan aplikasi lengkap dan `npm run build` menghasilkan frontend statis. |
| Dependencies | Manifest `package.json` dan `package-lock.json` berlaku untuk kedua komponen. Backend dan build memakai modul bawaan Node.js. Frontend memakai modul JavaScript proyek dan Web API bawaan browser. Daftar paket eksternal kosong dan `npm ci` memverifikasi konsistensi manifest dengan lockfile. |
| Development Configuration | `config.js` membaca variabel lingkungan untuk backend dan memilih mode frontend. Node.js memuat `.env` lokal jika tersedia. Variabel dari shell atau platform diprioritaskan dan `.env.example` menyediakan contoh yang aman untuk disalin. |

| Variabel | Nilai bawaan dan fungsi |
| --- | --- |
| `HOST` | `127.0.0.1`. Alamat yang digunakan server. |
| `PORT` | `3000`. Port HTTP server. |
| `STUDYTRACK_DATA` | `data/studytrack.json`. Berkas penyimpanan backend. Path relatif dihitung dari root repositori. |
| `STUDYTRACK_SECURE_COOKIE` | `0`. Ubah ke `1` untuk menambahkan atribut `Secure` saat aplikasi diakses melalui HTTPS. |
| `STUDYTRACK_FRONTEND_MODE` | `api` untuk `npm start`, `demo` untuk `npm run build`. Mode `api` memakai endpoint `/api` pada origin yang sama. Mode `demo` memakai penyimpanan browser. |

Untuk menguji frontend dalam mode demo dengan server lokal:

```sh
STUDYTRACK_FRONTEND_MODE=demo npm start
```

Mode frontend dimasukkan ke HTML saat server dimulai atau saat build statis.
Jika build statis memakai mode `api`, sajikan `/api` melalui backend StudyTrack pada origin yang sama.
Simpan nilai khusus lingkungan di `.env` atau variabel environment platform.
Git mengabaikan konfigurasi lokal dan data aplikasi.

Rujukan metodologi [The Twelve-Factor App](https://12factor.net/).

## Pengumpulan

Repositori GitHub berisi folder `frontend/`, `backend/`, `package.json`, dan berkas ini. Unggah ZIP kode yang sama ke LMS. Berikan akses ke akun pemeriksa jika repositorinya privat.
