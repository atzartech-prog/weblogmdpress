# MD-Press 🚀

**MD-Press** adalah weblog engine berbasis *Single Page Application (SPA)* murni yang sangat ringan, cepat, dan modern. Aplikasi ini dibangun hanya menggunakan HTML, CSS, dan JavaScript vanilla (tanpa framework berat seperti React atau Vue di sisi build). Postingan ditulis dalam file Markdown (`.md`), sementara pengaturan blog dan daftarnya dikelola menggunakan file konfigurasi JSON.

Aplikasi ini sangat cocok bagi Anda yang menginginkan blog pribadi berkecepatan tinggi, aman dari celah SQL injection, portabel, dan sangat mudah untuk dideploy secara gratis.

---

## ✨ Fitur Utama

*   **Tanpa Database & Server-Side Rendering (SSR)**: Berjalan sepenuhnya di peramban (client-side). Anda tidak memerlukan setup database MySQL atau runtime PHP.
*   **Kecepatan Akses Maksimal**: Karena hanya berupa file statis HTML/CSS/JS, blog dapat dimuat secara instan dan memiliki performa SEO yang optimal.
*   **Sistem Kustomisasi Terpusat (`config.json`)**: Ubah nama blog, tagline, deskripsi penulis, tautan sosial media, widget sidebar, hingga skema warna utama (HSL-based) cukup dari satu file konfigurasi JSON.
*   **Routing SPA yang Mulus**: Navigasi antar halaman (Home, Kategori, Tag, Pencarian, Artikel detail, Halaman statis) menggunakan hash routing (`#/`), menjaga agar halaman tidak berkedip saat memuat konten.
*   **Pencarian Cepat Client-Side**: Mesin pencari instan yang mencocokkan kata kunci terhadap judul, kategori, kutipan, dan tag artikel secara real-time.
*   **Daftar Isi Otomatis (Table of Contents)**: Secara otomatis memindai tag heading (`h2` dan `h3`) dalam artikel untuk membangun navigasi daftar isi dinamis dengan efek *smooth-scroll*.
*   **Cover Gambar Cerdas & Fallback Gradient**: Jika artikel tidak menyertakan URL gambar cover, sistem akan menghasilkan gradien warna modern unik secara otomatis menggunakan hash dari slug artikel.
*   **Tema Gelap & Terang (Dark/Light Mode)**: Dilengkapi toggle tema yang menyimpan pilihan pengguna secara permanen di `localStorage`.
*   **Highlighting Kode Pemrograman**: Dukungan pewarnaan sintaksis kode (syntax highlighting) untuk berbagai bahasa pemrograman menggunakan PrismJS.
*   **Estimasi Waktu Baca**: Menampilkan estimasi waktu membaca untuk setiap artikel berdasarkan jumlah kata.

---

## 📂 Struktur Direktori Proyek

```directory
md-press/
├── index.html                   # Cangkang utama web SPA (HTML)
├── config.json                  # Pengaturan identitas situs, menu, widget, dan warna tema
├── posts.json                   # Indeks katalog artikel (database artikel dalam format JSON)
├── css/
│   └── style.css                # Desain stylesheet modern dengan CSS Custom Variables & Responsivitas
├── js/
│   └── app.js                   # Logika router, AJAX loader, Markdown parser, dan pencarian
├── posts/                       # Folder penyimpan file tulisan (.md)
│   ├── about.md                 # Halaman statis Tentang Saya
│   ├── selamat-datang-di-md-press.md
│   └── ...                      # File artikel markdown lainnya
└── start.sh                     # Script pembantu untuk mendeteksi runtime & menjalankan server lokal
```

---

## 🚀 Cara Menjalankan Secara Lokal

### Di Termux / Linux / macOS
Aplikasi ini membutuhkan server lokal untuk melakukan request AJAX (karena protokol `file://` dibatasi oleh browser demi keamanan). 

1. Masuk ke direktori proyek:
   ```bash
   cd ~/md-press
   ```
2. Jalankan server lokal menggunakan script pembantu:
   ```bash
   bash start.sh
   ```
   *Script akan otomatis mendeteksi ketersediaan Python atau Node.js untuk menjalankan server di port **8080**.*
3. Buka browser Anda dan akses:
   🔗 **[http://localhost:8080](http://localhost:8080)**

---

## 🛠️ Panduan Konfigurasi JSON

### 1. File `config.json`
Mengontrol data situs, profil penulis, sosial media, dan layout blog.

```json
{
  "siteName": "Nama Blog Anda",
  "siteTagline": "Slogan pendek penjelasan blog",
  "siteLogo": "", // Kosongkan untuk memakai teks bawaan
  "author": {
    "name": "Nama Anda",
    "bio": "Biografi singkat penulis...",
    "avatar": "https://url-foto-profil.jpg"
  },
  "theme": {
    "accentColor": "250, 85%, 60%", // Kode HSL (Hue, Saturation, Lightness) warna aksen utama
    "defaultMode": "dark", // Pilihan awal tema: "dark" atau "light"
    "fontHeading": "'Outfit', sans-serif",
    "fontBody": "'Plus Jakarta Sans', sans-serif"
  },
  "navigation": [
    { "label": "Beranda", "url": "#/" },
    { "label": "Tech", "url": "#/category/Tech" },
    { "label": "Tentang Saya", "url": "#/page/about" }
  ],
  "socials": {
    "github": "https://github.com/username",
    "twitter": "https://twitter.com/username"
  },
  "widgets": {
    "aboutAuthor": true, // Tampilkan widget biodata di sidebar
    "recentPosts": true,  // Tampilkan widget artikel terbaru
    "categories": true,   // Tampilkan widget kategori
    "tags": true          // Tampilkan widget tag populer
  }
}
```

### 2. File `posts.json`
File ini adalah katalog pendaftaran seluruh postingan Anda. Setiap artikel baru **wajib didaftarkan** di sini agar tampil di sistem blog.

```json
[
  {
    "slug": "url-ramah-artikel-anda",
    "title": "Judul Artikel Anda yang Menarik",
    "date": "2026-06-24", // Format tanggal YYYY-MM-DD
    "category": "Kategori Artikel", // E.g. Tech, Lifestyle, Cooking
    "tags": ["Tag1", "Tag2"], // Tag kata kunci pencarian
    "excerpt": "Ringkasan tulisan Anda untuk ditampilkan di kartu artikel halaman depan...",
    "filePath": "posts/nama-file-artikel-anda.md", // Jalur relatif ke file .md Anda
    "coverImage": "https://url-gambar-sampul.jpg" // Kosongkan "" jika ingin memakai gradien otomatis
  }
]
```

---

## ✍️ Alur Menulis Posting Baru

1.  **Tulis Artikel**: Buat file `.md` baru di dalam folder `posts/` (contoh: `posts/tips-produktif.md`). Tulis artikel menggunakan format Markdown standar. Anda dapat menyematkan judul (`#`), sub-judul (`##`), tabel, kutipan, list, gambar, maupun potongan kode pemrograman.
2.  **Daftarkan di Indeks**: Buka file `posts.json` dan tambahkan data artikel Anda di bagian paling atas array (agar terdaftar sebagai tulisan terbaru).
3.  **Selesai**: Buka atau segarkan halaman blog Anda di browser, dan tulisan baru Anda akan langsung terpublikasi secara instan!

---

## ☁️ Panduan Deploy (Hosting Gratis)

Karena MD-Press murni static files (tanpa build step), Anda bisa menghostingnya secara gratis di berbagai platform static hosting modern:

### A. Deploy ke GitHub Pages (Paling Praktis)
1. Buat repositori baru di GitHub.
2. Push seluruh file proyek `md-press` Anda ke repositori tersebut.
3. Buka tab **Settings** di halaman repositori GitHub Anda.
4. Pilih menu **Pages** di kolom sebelah kiri.
5. Pada bagian **Build and deployment**, ubah Source menjadi **Deploy from a branch**.
6. Pilih branch `main` (atau `master`) dan folder `/ (root)`, kemudian klik **Save**.
7. Tunggu beberapa menit, dan situs Anda akan online di `https://username.github.io/nama-repo/`.

### B. Deploy ke Vercel / Netlify / Cloudflare Pages
Cukup buat akun di salah satu layanan tersebut, hubungkan dengan repositori GitHub Anda, dan pilih folder proyek Anda. Biarkan kolom *Build Command* kosong dan *Publish Directory* berisi `.` (root), lalu klik deploy.

---

## 📜 Lisensi
Proyek ini bersifat open-source di bawah lisensi MIT. Anda bebas memodifikasi, mendistribusikan, dan memanfaatkannya untuk keperluan pribadi maupun komersial.
