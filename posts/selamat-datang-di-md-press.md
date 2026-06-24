# Selamat Datang di MD-Press! 🚀

Selamat datang di **MD-Press**! Ini adalah platform weblog minimalis, super cepat, dan modern yang dirancang untuk Anda yang menyukai kesederhanaan. 

Jika platform blog tradisional seperti WordPress membutuhkan server PHP, MySQL database, dan setup yang rumit, MD-Press bekerja secara berbeda. Aplikasi ini berbasis **Single Page Application (SPA)** murni yang menggunakan HTML, CSS, dan JavaScript untuk membaca konfigurasi dari file JSON dan merender konten postingan langsung dari file `.md` (Markdown).

---

## 💡 Mengapa Memilih MD-Press?

Berikut adalah beberapa keunggulan utama dari blog berbasis Markdown:

1. **Kecepatan Maksimal**: Karena hanya berupa file statis HTML/JS, blog dimuat hampir secara instan.
2. **Keamanan Tinggi**: Tidak ada database SQL yang bisa diserang SQL Injection. Tidak ada celah keamanan PHP.
3. **Kemudahan Menulis**: Cukup buat file `.md` baru di folder `posts/`, daftarkan di `posts.json`, dan artikel Anda langsung online!
4. **Portabel**: Anda bisa memindahkan seluruh isi blog ini ke server mana pun (GitHub Pages, Netlify, Vercel, VPS) hanya dengan menyalin folder.
5. **Gaya Bebas & Fleksibel**: Desain antarmuka bisa disesuaikan sepenuhnya menggunakan CSS Modern dengan CSS custom properties (variables).

---

## 🛠️ Cara Menambah Postingan Baru

Proses menerbitkan tulisan baru sangatlah sederhana:

### Langkah 1: Buat File Markdown
Buat file baru di dalam folder `posts/`, misalnya `artikel-baru.md`. Isi file tersebut dengan format Markdown standar:

```markdown
# Judul Artikel Baru

Tulis paragraf di sini... Anda bisa menambahkan **tebal**, *miring*, [link](https://google.com), dan sebagainya.
```

### Langkah 2: Daftarkan di `posts.json`
Buka file `posts.json` di root folder, lalu tambahkan entri baru di bagian atas atau bawah array:

```json
{
  "slug": "artikel-baru",
  "title": "Judul Artikel Baru Anda",
  "date": "2026-06-24",
  "category": "Tech",
  "tags": ["Coding", "Markdown"],
  "excerpt": "Ringkasan singkat tentang isi artikel baru Anda untuk ditampilkan di halaman beranda.",
  "filePath": "posts/artikel-baru.md",
  "coverImage": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000"
}
```

---

## ✨ Fitur Menarik MD-Press yang Siap Digunakan

* **Dark/Light Mode**: Mengikuti preferensi sistem Anda secara otomatis atau bisa diubah secara manual melalui tombol toggle.
* **Pencarian Cepat**: Cari postingan secara instan menggunakan pencarian client-side terintegrasi.
* **Daftar Isi Otomatis**: Menampilkan navigasi cepat (Table of Contents) untuk heading artikel.
* **Estimasi Waktu Baca**: Menghitung berapa lama waktu yang dibutuhkan untuk membaca artikel.
* **Responsif**: Tampilan tetap rapi dan menawan baik di layar desktop besar, tablet, maupun smartphone.

Selamat menulis dan bereksperimen dengan MD-Press! Semoga platform ini dapat membantu Anda membagikan ide-ide hebat kepada dunia dengan cara yang lebih elegan.
