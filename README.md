# ⭐ Star Rating Component (Komponen Rating Bintang Interaktif)

Aplikasi komponen penilaian bintang interaktif (*Star Rating Component*) berbasis JavaScript murni dengan dukungan pratinjau *hover*, animasi pantulan klik, serta pemetaan label deskripsi ulasan (*Poor* hingga *Excellent*) secara dinamis.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Custom Data Attributes (`data-value`):**
   Menyimpan nilai numerik pada masing-masing elemen tombol bintang HTML untuk dibandingkan dengan indeks pilihan pengguna secara efisien.
2. **Mouse Hover Preview vs Selected State:**
   Memisahkan logika tampilan sementara (`mouseenter` / `mouseleave`) dengan variabel status permanen (`selectedRating`) saat tombol diklik.
3. **CSS Keyframe Animation Reflow:**
   Memicu ulang animasi pantulan tombol (`@keyframes starPop`) pada setiap klik dengan mengakses properti tata letak `offsetWidth`.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Barisan 5 tombol bintang, badge label ulasan, & form catatan
├── style.css        # Desain Neobrutalism pink-pop, efek bintang aktif, & animasi pop
└── script.js        # Logika event hover/klik bintang, kamus label ulasan, & submit handler
