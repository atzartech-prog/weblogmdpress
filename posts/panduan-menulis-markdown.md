# Panduan Lengkap Format Penulisan Markdown

Menulis menggunakan Markdown sangatlah efisien karena Anda tidak perlu melepaskan tangan dari keyboard untuk memformat teks. Dokumen ini adalah panduan cepat sekaligus demo bagaimana MD-Press merender berbagai elemen Markdown.

---

## 📝 Format Teks Dasar

Anda dapat memformat teks menjadi tebal, miring, atau coret dengan mudah:

* **Tebal (Bold)**: Gunakan ganda asterisk `**tebal**` atau ganda underscore `__tebal__`.
* *Miring (Italic)*: Gunakan satu asterisk `*miring*` atau satu underscore `_miring_`.
* ~~Coret (Strikethrough)~~: Gunakan ganda tilde `~~coret~~`.
* ***Tebal & Miring***: Gabungkan keduanya `***tebal & miring***`.

Paragraf dipisahkan oleh baris kosong. Untuk berpindah ke baris baru tanpa paragraf baru, berikan dua spasi di akhir baris lalu tekan Enter.

---

## 🔗 Link dan Gambar

Menambahkan tautan eksternal sangat mudah:  
Kunjungi website [Google](https://google.com) atau [GitHub](https://github.com).

Menyisipkan gambar menggunakan sintaks yang mirip dengan link, hanya ditambahkan tanda seru `!` di depan:

![Pemandangan Indah](https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop&q=80)
*Gambar: Ilustrasi pemandangan dari Unsplash*

---

## 📋 List (Daftar)

### Unordered List (Daftar Tidak Berurutan)
* Item Pertama
* Item Kedua
  * Sub-item Kedua A
  * Sub-item Kedua B
* Item Ketiga

### Ordered List (Daftar Berurutan)
1. Langkah Pertama
2. Langkah Kedua
3. Langkah Ketiga

---

## 💬 Blockquote (Kutipan)

> "Bahasa pemrograman terbaik di dunia adalah bahasa pemrograman yang membuat Anda produktif dan bahagia saat menggunakannya."
> 
> — *Anonim*

---

## 💻 Blok Kode & Syntax Highlighting

MD-Press dilengkapi dengan auto-highlighting untuk berbagai bahasa pemrograman menggunakan Prism.js. Cukup tentukan nama bahasa pemrograman setelah tiga backticks (```):

### Contoh JavaScript:
```javascript
// Fungsi untuk menghitung faktorial secara rekursif
function faktorial(n) {
  if (n <= 1) return 1;
  return n * faktorial(n - 1);
}

const angka = 5;
console.log(`Faktorial dari ${angka} adalah ${faktorial(angka)}`);
```

### Contoh CSS:
```css
:root {
  --primary-color: #6366f1;
  --bg-dark: #0f172a;
  --transition-smooth: all 0.3s ease;
}

body.dark {
  background-color: var(--bg-dark);
  color: #f8fafc;
}
```

---

## 📊 Tabel

Anda bisa membuat tabel untuk menampilkan data secara terstruktur:

| No | Kategori | Fitur Utama | Status |
| :--- | :---: | :--- | :---: |
| 1 | Database | Tanpa database (Flat File) | ✅ Aktif |
| 2 | Kecepatan | Load di sisi Client (SPA) | ✅ Aktif |
| 3 | Kustomisasi | Berbasis file `config.json` | ✅ Aktif |
| 4 | Komentar | Disqus / Utterances (Opsional) | ⏳ Rencana |

---

## 📐 Garis Pembatas (Horizontal Rule)
Gunakan tiga buah tanda minus `---` pada satu baris untuk membuat garis pembatas:

---

Dengan menguasai sintaks-sintaks sederhana di atas, Anda siap mempublikasikan konten berkualitas tinggi secara rapi dan profesional di MD-Press!
