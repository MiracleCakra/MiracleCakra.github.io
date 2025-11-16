# Data Analyst Portfolio

Portfolio website modern dan profesional untuk data analyst yang di-hosting di GitHub Pages.

## 🚀 Features

- **Modern Design**: Desain yang clean, modern, dan responsif
- **PDF Viewer**: Dapat menampilkan hasil analisa dan sertifikat dalam format PDF
- **Interactive**: Animasi smooth dan transisi yang menarik
- **Responsive**: Tampilan optimal di semua ukuran layar
- **Easy to Customize**: Mudah disesuaikan dengan data Anda sendiri

## 📁 Struktur Folder

```
portfolio/
├── index.html          # Halaman utama
├── styles.css          # Styling
├── script.js           # JavaScript functionality
├── README.md           # Dokumentasi
├── projects/           # Folder untuk PDF hasil analisa
│   ├── sales-analysis.pdf
│   ├── customer-segmentation.pdf
│   └── ...
└── certifications/     # Folder untuk PDF sertifikat
    ├── google-data-analytics.pdf
    ├── microsoft-data-analyst.pdf
    └── ...
```

## 🛠️ Cara Setup

### 1. Upload ke GitHub

1. Buat repository baru di GitHub dengan nama: `username.github.io` (ganti `username` dengan username GitHub Anda)
2. Upload semua file dari folder portfolio ini ke repository
3. Buat folder `projects` dan `certifications` di repository
4. Upload file PDF Anda ke folder yang sesuai

### 2. Customisasi Konten

Edit file `script.js` untuk mengubah data projects dan certifications:

```javascript
const projects = [
  {
    title: "Judul Project Anda",
    category: "Kategori",
    description: "Deskripsi singkat project",
    tags: ["Python", "SQL", "Tableau"],
    pdfPath: "projects/nama-file.pdf",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  // Tambahkan project lainnya...
];

const certifications = [
  {
    title: "Nama Sertifikat",
    issuer: "Penerbit Sertifikat",
    date: "2024",
    pdfPath: "certifications/nama-file.pdf",
  },
  // Tambahkan sertifikat lainnya...
];
```

### 3. Update Informasi Kontak

Edit file `index.html` di section Contact untuk mengubah informasi kontak Anda:

```html
<a href="mailto:email.anda@example.com">email.anda@example.com</a>
<a href="https://linkedin.com/in/yourprofile">linkedin.com/in/yourprofile</a>
<a href="https://github.com/yourusername">github.com/yourusername</a>
```

### 4. Customisasi About Section

Edit bagian "About Me" di `index.html` untuk menceritakan background Anda:

```html
<div class="about-text">
  <h3>Passionate About Data Analytics</h3>
  <p>Tuliskan background dan pengalaman Anda di sini...</p>
</div>
```

### 5. Aktifkan GitHub Pages

1. Buka repository di GitHub
2. Go to Settings → Pages
3. Pilih branch `main` atau `master` sebagai source
4. Klik Save
5. Website Anda akan tersedia di: `https://username.github.io`

## 📄 Menambahkan PDF Files

### Format Penamaan File PDF

Gunakan format penamaan yang konsisten:

- Lowercase
- Gunakan dash (-) untuk spasi
- Contoh: `sales-analysis.pdf`, `google-data-analytics.pdf`

### Upload PDF ke GitHub

1. Buat folder `projects` dan `certifications` di repository
2. Upload file PDF Anda:
   - Via web interface: Add file → Upload files
   - Via Git:
     ```bash
     git add projects/*.pdf
     git add certifications/*.pdf
     git commit -m "Add PDF files"
     git push
     ```

## 🎨 Customisasi Warna

Edit variabel CSS di file `styles.css`:

```css
:root {
  --primary-color: #6366f1; /* Warna utama */
  --secondary-color: #8b5cf6; /* Warna sekunder */
  --accent-color: #ec4899; /* Warna aksen */
  /* ... */
}
```

## 📱 Responsive Design

Website ini sudah responsive dan akan tampil optimal di:

- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔧 Teknologi yang Digunakan

- HTML5
- CSS3 (Custom properties, Grid, Flexbox)
- JavaScript (Vanilla JS)
- Font Awesome Icons
- Google Fonts (Inter)

## 📊 Sections

1. **Hero**: Intro dengan statistik
2. **About**: Profil dan highlight
3. **Skills**: Technical skills dengan progress bar
4. **Projects**: Portfolio hasil analisa (dengan PDF viewer)
5. **Certifications**: Sertifikat (dengan PDF viewer)
6. **Contact**: Form kontak dan informasi kontak

## 💡 Tips

1. **Optimasi PDF**: Compress PDF files untuk loading yang lebih cepat
2. **Gambar Profile**: Tambahkan foto profile di About section
3. **SEO**: Update meta tags di `<head>` untuk SEO yang lebih baik
4. **Analytics**: Tambahkan Google Analytics untuk tracking visitors
5. **Form Integration**: Integrasikan contact form dengan EmailJS atau Formspree

## 🚀 Advanced Setup

### Menambahkan Custom Domain

1. Beli domain (contoh: `namanda.com`)
2. Di GitHub Settings → Pages, masukkan custom domain
3. Update DNS settings di domain provider:

   ```
   Type: A
   Name: @
   Value: 185.199.108.153
          185.199.109.153
          185.199.110.153
          185.199.111.153

   Type: CNAME
   Name: www
   Value: username.github.io
   ```

### Menambahkan Contact Form Functionality

Gunakan EmailJS (gratis):

1. Daftar di [EmailJS](https://www.emailjs.com/)
2. Setup email service
3. Tambahkan script di `index.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   ```
4. Update form handler di `script.js`

## 📝 Lisensi

Free to use for personal portfolio websites.

## 🤝 Support

Jika ada pertanyaan atau butuh bantuan, silakan buat issue di repository ini.

---

**Happy Coding! 🚀**
