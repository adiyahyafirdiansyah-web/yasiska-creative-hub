# IMPLEMENTATION PLAN --- Yasiska Creative Hub

## 1. Strategi

Bangun secara bertahap. Setiap tahap harus menghasilkan sesuatu yang
bisa dijalankan dan diverifikasi sebelum tahap berikutnya dimulai.

Jangan meminta Copilot membangun seluruh aplikasi sekaligus.

## 2. Tahap implementasi

### Tahap 0 --- Project setup

Target: - React + Vite + TypeScript. - Tailwind CSS. - React Router. -
Struktur folder awal. - Aplikasi dapat dijalankan dan build.

Selesai jika: - Dev server berjalan. - Build berhasil. - Struktur proyek
dapat dipahami.

### Tahap 1 --- Design system

Target: - Token warna, tipografi, spacing, radius. - Button, input,
badge, card, modal, empty state. - Responsive baseline.

Selesai jika: - Komponen dasar konsisten. - Tidak ada halaman produk
penuh yang dibangun sebelum fondasi visual tersedia.

### Tahap 2 --- Public pages

Urutan: 1. Public layout dan navigation. 2. Homepage. 3. Explore. 4.
Work Detail. 5. Creator Profile. 6. Mading. 7. Mading Detail. 8. About.

Selesai jika: - Semua route publik yang ditetapkan berfungsi. -
Search/filter dasar berfungsi. - Showcase hanya membaca Work yang sudah
dipilih dan siap dipublikasikan. - Creator Profile publik hanya tampil
jika Creator memiliki minimal satu Work publik. - Perilaku publik Mading
mengikuti aturan yang telah dikonfirmasi.

### Tahap 3 --- Fondasi data

Target: - Model Creator, Work, WorkCreator, kategori V1, WorkAsset, dan
Mading. - Relasi Work-Creator many-to-many. - WorkAsset `roles[]`
terpisah dari format. - Shared service/repository abstraction. -
In-memory + mock seed data; tidak menggunakan localStorage atau layanan
eksternal.

Selesai jika: - Creator tidak diperlakukan sebagai akun. - Kategori
terbatas pada tujuh kategori V1 dan satu Work dapat memiliki satu sampai
tiga kategori. - Source data tetap sintetis dan dapat kembali ke seed
awal setelah reload. - UI tidak mengimpor fixture secara langsung. -
Keputusan OPEN tidak diisi dengan asumsi.

### Tahap 4 --- Pengelolaan Showcase oleh Admin

Urutan: 1. Admin mengelola record Creator: tambah, edit, dan hapus
Creator yang tidak memiliki Work terkait. Penghapusan Creator yang masih
terhubung ke Work harus dicegah dan menampilkan Work terkait. 2. Admin
menambahkan Work yang sudah dipilih dan perizinannya telah diselesaikan
di luar platform. 3. Menghubungkan satu atau beberapa Creator melalui
WorkCreator; contribution opsional. 4. Menetapkan satu sampai tiga
kategori V1. 5. Menambahkan aset dengan format dan `roles[]` yang sesuai.
Satu aset dapat memiliki beberapa role tanpa duplikasi; maksimal satu
aset per Work memiliki role `cover`, dan beberapa aset boleh memiliki
role `process` atau `attachment`. 6. Mengelola publikasi atau menghapus
Work yang diturunkan.

Selesai jika: - Creator dapat dibuat tanpa akun dan tanpa Work terkait.
- Perubahan data Creator tidak mengubah Work atau relasi Work-Creator dan
langsung tercermin pada halaman publik yang relevan. - Creator yang
memiliki Work terkait tidak dapat dihapus. - Karya non-gambar dan
multi-format dapat direpresentasikan. - Relasi multi-Creator tidak
menduplikasi Work. - Creator tetap ada saat Work dihapus. - V1 tidak
menambahkan consent workflow, review status, approval pipeline, atau
arsip Work.

### Tahap 5 --- Mading management

Urutan: 1. Pertahankan model dan service Mading terpisah dari Work. 2.
Admin mengelola posting Mading dengan field sesuai kategori dan alur
publikasi yang dikonfirmasi.

Selesai jika: - Mading tetap terpisah dari Work dan menggunakan sumber
data bersama. - Aturan visibilitas dan detail final pengelolaan yang
masih OPEN tidak diasumsikan.

### Tahap 6 --- Integrasi

Target: - Integrasi seluruh alur. - Konsistensi data lintas halaman. -
Empty/loading/error states. - Reset in-memory ke mock seed. - Perbaikan interaksi yang
belum berfungsi.

Selesai jika: - Admin memasukkan Work terpilih ke sumber data bersama
dan Work tampil pada Showcase. - Creator Profile hanya tampil saat ada
Work publik. - Penurunan Work menghapus Work tetapi mempertahankan
Creator. - Alur Admin mengelola Mading mengikuti kontrak final yang
disepakati.

### Tahap 7 --- Quality assurance

Target: - Responsive testing. - Keyboard/accessibility review. -
Typecheck, lint, build. - Pengujian alur utama. - Perbaikan bug.

Selesai jika: - Kriteria dalam `TEST_PLAN.md` lulus atau keterbatasannya
didokumentasikan.

## 3. Strategi prompt GitHub Copilot

Untuk setiap tahap, prompt harus: 1. Meminta Copilot membaca dokumen
proyek. 2. Meminta Copilot memeriksa kode yang sudah ada. 3. Menyebut
target yang spesifik. 4. Menyebut file/area yang boleh diubah. 5.
Menyebut hal yang tidak boleh diubah. 6. Meminta hasil verifikasi. 7.
Meminta laporan file berubah dan keterbatasan.

Jangan memberi prompt seperti "buat seluruh website sampai selesai".

## 4. Prompt dasar yang dapat digunakan berulang

``` text
Before making changes, read AGENTS.md and the
relevant project documents.

Inspect the existing code and identify the
smallest set of files needed for this task.

Implement only the requested task. Preserve
existing working behavior and follow the
documented product and design decisions.

Do not invent new features or change the
product direction. If a requirement conflicts
with an existing decision, explain the conflict
before changing it.

After implementation, run the relevant checks
available in this project. Report:
- files created or changed
- behavior implemented
- checks performed and their results
- known limitations or unresolved issues
```

## 5. Rekomendasi urutan kerja dengan Copilot

-   Selesaikan satu prompt sebelum mengirim prompt berikutnya.
-   Jalankan aplikasi setelah perubahan yang signifikan.
-   Periksa visual di browser, bukan hanya menerima klaim Copilot.
-   Periksa diff sebelum menerima perubahan besar.
-   Minta penjelasan fungsi file yang belum dipahami.
-   Gunakan Git commit setelah setiap tahap yang stabil.
-   Jika Copilot merusak fitur, kembalikan perubahan melalui Git dan
    perbaiki tugas secara lebih kecil.

## 6. Prioritas demonstrasi

Urutan prioritas: 1. Identitas dan homepage. 2. Model data dan
repository in-memory. 3. Explore, Work Detail, dan Creator Profile
multi-format. 4. Pengelolaan Showcase oleh Admin. 5. Mading management
oleh Admin. 6. Responsiveness dan polish.

Alur karya end-to-end lebih penting daripada banyak fitur tambahan.

## 7. Batas scope

Jangan menambahkan tanpa keputusan baru: - Chat atau komentar publik. -
Like/follow. - Notifikasi eksternal. - Registrasi publik. - Integrasi
akun sekolah. - Payment. - Analytics kompleks. - Backend produksi.
