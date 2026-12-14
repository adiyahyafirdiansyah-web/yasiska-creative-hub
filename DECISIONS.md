# DECISIONS --- Catatan Keputusan Produk dan Teknis

Dokumen ini mencatat keputusan yang sudah disepakati. Keputusan tidak
boleh diubah diam-diam oleh AI coding agent.

## 1. Identitas produk

**Keputusan:** Yasiska Creative Hub adalah platform ekosistem kreatif
siswa DKV SMK Yasiska, bukan website sekolah formal yang berpusat pada
struktur organisasi.

Fungsi utama:

1. **Showcase:** menampilkan karya siswa dalam beragam bentuk.
2. **Mading:** pusat informasi dan publikasi kreatif sekolah; fungsi
   yang telah ada dipertahankan.
3. **Coming soon:** fungsi ketiga belum ditentukan dan tidak boleh
   diasumsikan atau dirancang pada tahap ini.

Fokus: karya siswa, kreator, proses kreatif, Mading digital, dan alur
kurasi.

## 2. Tujuan prototype

**Keputusan:** Prototype dibuat untuk demonstrasi dan evaluasi konsep.
Belum menjadi sistem produksi sekolah.

Gunakan data fiktif dan simulasi lokal.

## 3. Akun dan login

**Keputusan final V1:** hanya ada satu jenis akun pengelola, yaitu
Admin. Creator adalah data identitas dan bukan akun login. Autentikasi
dan otorisasi produksi belum menjadi fokus fondasi prototype; mock
authentication bukan keamanan produksi.

-   Creator record sebagai identitas siswa/kreator terpisah dari entitas
    akun.
-   Siswa tidak membutuhkan akun atau password.
-   Tidak menggunakan akun sekolah asli.
-   Tidak ada registrasi publik.
-   Lingkungan harus diberi label prototype/demo.

## 4. Teknologi

**Keputusan rancangan:** React + Vite + TypeScript + Tailwind CSS +
React Router.

**Penyimpanan prototype V1:** in-memory + mock data melalui abstraksi
service/repository. Data dapat kembali ke seed awal setelah halaman
dimuat ulang. Jangan menggunakan localStorage sebagai fondasi.

Belum menggunakan backend/database produksi.

## 5. Design identity

**Keputusan final:** - Minimalist editorial contemporary. -
White/warm-white dominan. - Orange gradient sebagai ambient accent. -
Playfair Display untuk display/editorial secara selektif. - Manrope
untuk UI dan body. - Whitespace dan grid yang bersih. - Hindari
cyberpunk, neon, tactical, glassmorphism, dan dekorasi berlebihan.

**Soft Ambient Mosaic (keputusan final):**

- Varian A — Very subtle dipilih sebagai intensitas utama karena memberi
  kedalaman hangat tanpa bersaing dengan karya, keterbacaan, atau karakter
  editorial yang tenang.
- Sistem tersedia secara reusable di tingkat aplikasi, tetapi penerapannya
  opt-in dan kontekstual; bukan background otomatis pada body atau semua
  halaman.
- Homepage menjadi penerapan ambient utama. Explore, Work Detail, dan
  Creator Profile boleh menggunakan ambient yang lebih ringan pada area
  intro jika komposisinya mendukung.
- Artwork stage, artwork grid, filter, form, dan dashboard tetap netral.
- Mading dan halaman yang belum diimplementasikan tidak termasuk lingkup
  penerapan saat ini; perlakuannya ditentukan terpisah saat halamannya ada.

## 6. Homepage

**Keputusan final:** - Identity-first. - Hero visual abstrak. -
Headline: "A space for ideas to take shape." - Tiga Selected Works. -
Kategori bidang Showcase disajikan secara editorial; cakupannya mengikuti
keputusan kategori bidang terbaru. - Mading preview hingga tiga
postingan yang memenuhi aturan visibilitas Mading setelah dikonfirmasi. -
Plant scroll animation dihapus. - Tidak menggunakan hero generik yang
penuh ornamen.

## 7. Explore

**Keputusan final V1:** - Showcase merupakan galeri pilihan yang sudah
dipilih dan siap dipublikasikan, bukan arsip seluruh tugas siswa. -
Seleksi dan perizinan dilakukan langsung di luar platform. - Karya yang
diturunkan dihapus dari data platform; Creator tetap disimpan. - Tiga kolom desktop.
- Dua kolom tablet. - Mobile menyesuaikan lebar. - Urutan Showcase
harus deterministik; aturan pengurutan final masih OPEN. - Kategori
bidang: Desain Grafis, Ilustrasi,
Fotografi, Motion, Kemasan, Penulisan, dan Penelitian. Satu Work
memiliki satu sampai tiga kategori. - Format aset V1: image, video,
audio, document, text, dan link; format terpisah dari kategori dan role.
Website, aplikasi, dan game belum termasuk cakupan Showcase V1. - Satu
karya dapat memiliki beberapa aset dalam format berbeda dan tidak
diwajibkan memiliki gambar sebagai hasil utama.

## 8. Work Detail dan Creator Profile

**Keputusan final:** - Detail karya menampilkan representasi utama yang
sesuai dengan format karya, overview, dokumentasi proses bila tersedia,
dan atribusi kreator. - Karya dapat memiliki beberapa kreator dan
kontribusinya perlu direpresentasikan. - Dokumentasi proses opsional dan
fleksibel. - Profil kreator adalah identitas sederhana yang terhubung
dengan karya, bukan fungsi utama terpisah atau biodata sekolah. - Profil
memuat nama, kelas opsional, bio, minat, foto, tautan portofolio
eksternal opsional, serta karya yang dipublikasikan. - Bio Profile publik hanya
tersedia jika Creator memiliki minimal satu Work yang masih
dipublikasikan. - Creator record tidak otomatis memiliki akun. - Tidak ada fitur
pertemanan, pesan pribadi, atau endorsement.

## 9. Mading

Mading dipertahankan sebagai domain terpisah. Keputusan visual terdahulu
yang tetap berlaku adalah dasar editorial dengan aksen fisik papan
pengumuman yang halus.

**Legacy/current prototype reference (not a finalized V1 data
contract):** keputusan terdahulu mencatat tanpa featured announcement,
kategori Agenda → Kesempatan → Prestasi → Artikel, urutan terbaru di
dalam kategori, dan maksimal tiga posting per kategori. Rincian kategori,
field, publikasi, dan alur pengelolaan Mading berstatus OPEN dalam V1;
jangan memperlakukan butir legacy tersebut sebagai persyaratan final
tanpa konfirmasi.

## 10. Creator records

- Creator adalah data identitas: id dan name wajib; class, photo, bio,
  interests, dan portfolioUrl opsional.
- Creator tidak memiliki akun login.
- Creator tetap tersimpan walaupun tidak memiliki Work publik.
- Bio Profile publik hanya ditampilkan jika Creator memiliki minimal
  satu Work yang masih dipublikasikan.
- Admin dapat membuat dan mengedit Creator melalui Creator Management.
  Nama wajib diisi; portfolioUrl yang diberikan harus berupa URL
  HTTP/HTTPS yang valid. Field lain tetap opsional.
- Creator yang masih terhubung ke Work tidak dapat dihapus. Mengedit atau
  menghapus Creator tidak boleh mengubah Work; Creator tanpa Work dapat
  dihapus.

## 11. Admin

Admin adalah satu-satunya jenis akun pengelola V1. Admin mengelola data
Creator, menambahkan dan mengelola Work siap publikasi, aset, kategori,
publikasi/penurunan, serta Mading. Detail autentikasi/otorisasi produksi
belum menjadi fokus fondasi prototype.

## 12. Workflow karya

**Keputusan final V1:** Showcase hanya menampung karya yang telah
dipilih dan perizinannya diselesaikan langsung di luar platform. Admin
memasukkan Work yang siap dipublikasikan. Tidak ada submission,
consent-record, workflow review, approval digital, rejected, atau
archived untuk Work. Penurunan Work menghapus Work dari data platform;
Creator tidak otomatis ikut dihapus. Data contoh harus sintetis.

## 13. Privasi dan keamanan

**Keputusan final V1 untuk prototype:** - Gunakan data sintetis, bukan
data pribadi siswa nyata. - Creator bukan akun. - Hanya ada satu jenis
akun pengelola: Admin. - Penyimpanan prototype adalah in-memory + mock
data; data dapat kembali ke seed saat reload. - localStorage bukan
fondasi V1. - Autentikasi/otorisasi produksi berada di luar fokus
prototype.

## 14. Prinsip implementasi

-   Satu sumber data bersama untuk seluruh halaman.
-   Komponen reusable.
-   Service layer memisahkan UI dari penyimpanan.
-   Tidak membuat tombol inert.
-   Tidak menambah fitur tanpa alasan.
-   Satu tahap implementasi diselesaikan dan diuji sebelum tahap
    berikutnya.

## 15. Perubahan keputusan

Jika keputusan perlu diubah: 1. Jelaskan masalah yang membuat perubahan
diperlukan. 2. Jelaskan dampak pada produk, desain, data, dan kode. 3.
Minta persetujuan pemilik proyek. 4. Perbarui dokumen ini dan dokumen
terkait. 5. Baru implementasikan perubahan.

## 16. Keputusan model Showcase

- Kategori bidang dan format karya tidak saling menggantikan. Kategori
  V1 adalah Desain Grafis, Ilustrasi, Fotografi, Motion, Kemasan,
  Penulisan, dan Penelitian. Satu Work memiliki satu sampai tiga
  kategori.
- Format aset konseptual V1 adalah `image`, `video`, `audio`,
  `document`, `text`, dan `link`. Website, aplikasi, dan game belum
  termasuk cakupan Showcase V1.
- Work adalah satu karya yang telah dipilih dan siap dipublikasikan.
  Work memiliki satu atau beberapa Creator melalui relasi
  many-to-many; contribution opsional.
- WorkAsset memiliki `roles[]` terpisah dari `format`; role yang
  tersedia adalah `cover`, `final`, `process`, dan `attachment`. Satu
  aset dapat memiliki beberapa role dan tetap disimpan satu kali.
  Role opsional; `roles: []` valid dan tidak ada role default. Maksimal
  satu aset per Work dapat memiliki role `cover`; beberapa aset dapat
  memiliki role `process` atau `attachment`.
- Work wajib memiliki minimal satu WorkAsset. Image, video, audio,
  document, dan link wajib memakai URL absolut HTTP/HTTPS yang valid;
  URL dengan protokol lain atau kredensial ditolak. Text wajib memiliki
  isi teks biasa. Source tidak boleh kosong sebelum aset disimpan; upload
  belum tersedia.
- Karya tidak wajib memiliki gambar. Dokumentasi proses opsional.
- Creator adalah data identitas, bukan akun, dan tetap disimpan tanpa
  Work publik. Creator Profile publik memerlukan minimal satu Work yang
  masih dipublikasikan.
- Seleksi/perizinan dilakukan langsung di luar platform. Tidak ada
  consent record, review status, approval pipeline, atau arsip Work.
- Work yang diturunkan dihapus dari data platform; Creator tidak
  otomatis ikut dihapus.

### OPEN DECISIONS

- Panjang dan aturan validasi title, description, bio, serta field teks
  lainnya.
- Apakah class berupa teks atau referensi; apakah interests berupa teks
  bebas atau pilihan; bentuk sumber foto.
- Preview video/audio/dokumen/teks/link, metadata attachment, batas
  ukuran, serta validasi konten media di luar validasi source URL/teks V1.
- Mekanisme penyimpanan/pemulihan media atau backend di masa depan jika
  prototype diadopsi; bukan bagian dari penyimpanan V1.
- Apakah satu Work boleh memiliki beberapa aset `final`.
- Mekanisme autentikasi prototype, serta autentikasi dan otorisasi
  produksi.
- Aturan pengurutan final untuk daftar Showcase.
- Apakah penghapusan Work memerlukan pemulihan sementara dan bagaimana
  mengelola aset yang digunakan oleh lebih dari satu Work.
- Detail final field, kategori, status, aturan publikasi/visibilitas,
  dan pengelolaan Mading.
- Pemetaan/migrasi data lama ke model V1; jangan menyimpulkan publikasi
  hanya dari status lama `approved`.
- Apakah `order` berlaku global per Work atau dalam kelompok tertentu.

## 17. Keputusan legacy yang superseded

Dokumen atau kode lama dapat memuat model Student sebagai akun, role
Curator, submission internal, consent digital, review/approval status,
arsip Work yang retained, sembilan kategori bidang lama, format Website/
Demo, atau localStorage. Semua itu adalah riwayat/legacy dan bukan
keputusan aktif V1. Jangan mengimplementasikannya kembali tanpa revisi
spesifikasi yang disetujui.
