# PRD --- Yasiska Creative Hub

## 1. Ringkasan produk

**Yasiska Creative Hub** adalah platform ekosistem kreatif siswa DKV
SMK Yasiska dengan tiga fungsi utama:

1. **Showcase** — tempat siswa menampilkan karya terbaik dalam beragam
   bentuk, tidak terbatas pada desain visual.
2. **Mading** — pusat informasi dan publikasi kreatif sekolah. Fungsi
   Mading yang telah berjalan tetap dipertahankan.
3. **Coming soon** — fungsi ketiga belum ditentukan dan tidak termasuk
   dalam ruang lingkup fitur saat ini.

Produk ini bukan website sekolah formal yang berpusat pada struktur
organisasi dan pengumuman umum. Fokusnya adalah karya, kreator, proses,
dan informasi yang relevan dengan aktivitas DKV.

Pernyataan produk: ruang digital bagi siswa DKV SMK Yasiska untuk
menampilkan karya kreatif dan menemukan publikasi sekolah yang relevan.

## 2. Tujuan

1.  Menjadi Showcase digital karya siswa DKV dalam berbagai format.
2.  Memberi atribusi yang jelas kepada satu atau beberapa kreator.
3.  Menampilkan dokumentasi proses bila tersedia dan relevan.
4.  Mempertahankan Mading sebagai pusat informasi kreatif sekolah yang
    terstruktur.
5.  Menyediakan Showcase untuk karya yang telah dipilih dan diizinkan
    secara langsung di luar platform.
6.  Membuktikan konsep melalui prototype interaktif yang dapat
    didemonstrasikan.

## 3. Pengguna dan peran

### Guest

-   Melihat Work yang sudah dipublikasikan, Creator Profile yang
    memenuhi syarat publikasi, dan Mading sesuai aturan visibilitas
    yang masih OPEN.
-   Tidak dapat mengunggah karya atau mengelola Mading.

### Creator

-   Merupakan data identitas kreator yang dapat memiliki banyak Work.
-   Bukan akun autentikasi dan tidak memiliki akses login.
-   Bio Profile publik hanya tersedia jika Creator memiliki minimal
    satu Work yang masih dipublikasikan.
-   Record Creator tetap disimpan meskipun tidak memiliki Work publik.

### Admin

-   Satu-satunya jenis akun pengelola pada V1.
-   Mengelola data Creator, Work dan aset, kategori, publikasi/penurunan,
    serta Mading.
-   Menambahkan Work hanya setelah karya dipilih dan perizinannya
    diselesaikan langsung di luar platform.
-   Autentikasi dan otorisasi produksi bukan fokus fondasi prototype;
    mock authentication bukan keamanan produksi.

## 4. Ruang lingkup fitur

### 4.1 Homepage

-   Identitas-first, bukan dashboard-style.
-   Hero abstrak yang terinspirasi proses desain: grid, bidang, fragmen
    tipografi, dan hubungan visual.
-   Headline: "A space for ideas to take shape."
-   Deskripsi: "Ruang eksplorasi kreatif, proses, dan karya siswa
    Desain Komunikasi Visual SMK Yasiska."
-   CTA: "Explore works".
-   Tiga Selected Works yang telah dipilih sebelum dimasukkan ke platform.
-   Daftar bidang Showcase yang ditetapkan pada kategori karya.
-   Preview hingga tiga postingan Mading terbaru sesuai aturan
    visibilitas Mading yang kelak dikonfirmasi.
-   Footer informatif.

### 4.2 Showcase / Explore

Kategori bidang:

1. Desain Grafis
2. Ilustrasi
3. Fotografi
4. Motion
5. Kemasan
6. Penulisan
7. Penelitian

Setiap Work memiliki satu sampai tiga kategori; kategori ditentukan
Admin berdasarkan substansi karya.

Kategori bidang dan format karya adalah klasifikasi terpisah. Format
aset yang didukung secara konseptual adalah image, video, audio,
document, text, dan link. Website, aplikasi, dan game belum termasuk
cakupan Showcase V1. Karya dapat memiliki beberapa aset dengan format
berbeda; format tidak menggantikan kategori bidang maupun role aset.
Setiap WorkAsset memiliki satu atau beberapa role: cover, final,
process, dan attachment. Satu aset dapat berperan sebagai cover dan
final sekaligus tanpa menggandakan aset; setiap Work maksimal memiliki
satu aset yang berperan sebagai cover. Beberapa aset dapat memiliki
role process atau attachment. Satu karya dapat memiliki beberapa
kreator beserta kontribusinya. Dokumentasi proses bersifat opsional.
Karya tidak diwajibkan memiliki gambar sebagai hasil utama.

Contoh karya mengikuti tujuh kategori di atas. Website, aplikasi, dan
game belum termasuk cakupan Showcase V1.

Fitur: - Grid tiga kolom pada desktop. - Search berdasarkan metadata
karya yang tersedia. - Filter kategori bidang. - Sortir yang sederhana.
- Urutan Showcase harus deterministik dan tidak berubah acak setiap
reload; aturan pengurutan final masih OPEN. - Showcase hanya memuat karya pilihan yang sudah siap
dipublikasikan. - Seleksi dan perizinan dilakukan di luar platform;
tidak ada review atau consent workflow digital. - Work yang diturunkan
dihapus dari data platform; Creator tetap disimpan. -
Kartu menampilkan representasi yang sesuai dengan karya, judul, kategori
bidang, kreator, dan kontribusinya bila tersedia. - Load More atau
pagination.

### 4.3 Work Detail

-   Breadcrumb.
-   Judul, deskripsi opsional, kategori, format, dan satu atau beberapa
    Creator; kelas Creator opsional.
-   Representasi utama karya yang sesuai dengan formatnya. Untuk karya
    visual, final artwork tetap menjadi fokus utama.
-   Aset ditampilkan menurut format dan role-nya; cover menjadi
    representasi kartu Showcase, final menjadi hasil akhir, process
    menjadi dokumentasi proses, dan attachment menjadi materi pendukung.
-   Aset pendukung dan dokumentasi proses yang fleksibel serta opsional.
-   Atribusi dan tautan ke profil satu atau beberapa kreator.
-   Related works.

Jangan memaksa semua format atau kategori menggunakan struktur visual
dan tahapan proses yang identik.

### 4.4 Creator Profile

-   Nama tampilan, kelas opsional, foto, bio, minat kreatif.
-   Tautan portofolio eksternal opsional.
-   Daftar karya publik.
-   Creator Profile hanya tampil jika Creator memiliki minimal satu Work
    yang masih dipublikasikan.
-   Hanya menampilkan informasi yang memang ditetapkan sebagai informasi
    publik.
-   Tidak menampilkan NIS, tanggal lahir, alamat, atau data privat.
-   Profil adalah identitas kreator yang terhubung dengan karya, bukan
    jejaring sosial. Tidak ada pertemanan, pesan pribadi, atau
    endorsement.

### 4.5 Mading

Mading adalah domain dan model terpisah dari Work. Pertahankan model
serta fungsi publik yang ada sejauh sesuai kebutuhan Mading. Detail
field, format konten, urutan/kategori, dan alur pengelolaan Admin belum
ditetapkan oleh Fondasi Data V1.

**Legacy/current prototype reference:** dokumen terdahulu menetapkan
kategori Agenda, Kesempatan, Prestasi, Artikel; urutan tertentu; dan
landing maksimal tiga posting per kategori. Pertahankan sebagai
informasi historis, bukan persyaratan V1 baru, sampai dikonfirmasi.

### 4.6 Akun dan akses Admin

-   Hanya ada satu jenis akun pengelola: Admin.
-   Creator bukan akun dan tidak memiliki login.
-   Detail autentikasi prototype belum menjadi bagian fondasi data V1.
-   Autentikasi dan otorisasi produksi berada di luar scope.

### 4.7 Pengelolaan Work oleh Admin

-   Seleksi dan perizinan dilakukan langsung di luar platform.
-   Admin menambahkan dan mengelola Work yang sudah siap
    dipublikasikan, relasi Creator, kategori, serta asetnya.
-   Tidak ada status review, approval digital, rejected, atau archived.
-   Penurunan Work menghapus Work dari data platform; Creator tidak
    otomatis ikut dihapus.

### 4.8 Pengelolaan Admin

Admin mengelola Creator, Work siap dipublikasikan, aset, kategori,
publikasi/penurunan, dan Mading. Detail halaman, navigasi, autentikasi,
serta alur final pengelolaan Mading sebelumnya berstatus OPEN. Fondasi UI
Admin prototype kini menetapkan route `/admin` untuk Dashboard,
`/admin/works` untuk daftar Work, dan `/admin/creators` untuk daftar
Creator. Dashboard menampilkan jumlah Work dan Creator serta beberapa
Work terbaru. Daftar Work menampilkan judul, kategori, Creator, dan
jumlah aset; daftar Creator menampilkan nama, kelas bila tersedia, dan
jumlah Work terkait.

Admin dapat menambah, mengedit, dan menghapus Work melalui repository
in-memory. Work harus memiliki judul, satu sampai tiga kategori, satu
atau beberapa Creator, dan minimal satu WorkAsset. Source aset mengikuti
validasi format V1 pada `DATA_CONTRACTS.md`. Operasi ini langsung
memperbarui data yang dibaca Showcase dan Creator Profile selama aplikasi
berjalan.

Creator Management memungkinkan Admin membuat, membaca, dan mengedit
Creator melalui repository in-memory. Nama wajib; kelas, foto, bio,
minat, dan portfolio URL opsional. Portfolio URL yang diisi harus
berupa URL HTTP/HTTPS yang valid. Creator yang memiliki Work terkait
tidak dapat dihapus; daftar Work terkait ditampilkan sebelum penghapusan.
Creator tanpa Work boleh dihapus. Mengedit atau menghapus Creator tidak
mengubah Work atau relasi Work-Creator. Data Creator yang diedit langsung
digunakan halaman publik selama aplikasi berjalan. Autentikasi
prototype/produksi tetap OPEN dan berada di luar lingkup implementasi
ini. Detail pengelolaan Mading tetap OPEN serta tidak termasuk tahap
Admin UI ini.

## 5. Prinsip produk

-   Karya dan kreator sama pentingnya.
-   Proses kreatif tidak boleh menjadi ornamen; tampilkan sebagai
    dokumentasi yang relevan.
-   Identitas visual harus terasa seperti galeri editorial, bukan
    template dashboard generik.
-   Mading adalah pusat informasi, bukan papan dekoratif yang terlalu
    literal.
-   Fitur harus memiliki fungsi nyata dalam alur demonstrasi.
-   Jangan menambah fitur yang tidak memperkuat tujuan utama.
-   Fungsi ketiga berstatus coming soon; tidak ada fitur atau asumsi
    tentang fungsi tersebut dalam ruang lingkup ini.
-   Showcase adalah galeri karya pilihan yang lolos kurasi, bukan arsip
    menyeluruh seluruh tugas siswa.

### 5.1 Seleksi, perizinan, dan data

-   Seleksi dan perizinan karya dilakukan langsung di luar platform
    sebelum Admin menambahkan Work.
-   Platform V1 tidak mencatat atau memverifikasi bukti persetujuan
    digital dan tidak mengelola consent workflow.
-   Gunakan data sintetis; jangan memasukkan data pribadi siswa nyata.

## 6. Kriteria keberhasilan

Prototype dinilai berhasil jika: 1. Pengunjung memahami identitas
Yasiska dari homepage. 2. Pengunjung dapat menemukan karya Showcase
terpilih melalui metadata yang tersedia. 3. Detail karya menghubungkan
representasi, aset, Creator, dan proses bila tersedia. 4. Admin dapat
melakukan CRUD Creator dan mengelola Work, relasi Creator, kategori dan
aset tanpa memutus relasi secara diam-diam. 5. Creator Profile
publik hanya tersedia selama ada Work yang dipublikasikan. 6. Penurunan
Work menghapus Work tanpa menghapus Creator. 7. Mading tetap dikelola
sebagai domain terpisah. 8. Tampilan konsisten di desktop, tablet, dan
mobile.

## 7. Di luar ruang lingkup prototype

-   Autentikasi produksi.
-   Integrasi akun sekolah.
-   Database sekolah sungguhan.
-   Penyimpanan cloud untuk media.
-   Notifikasi email/WhatsApp.
-   Pembayaran atau fitur komersial.
-   Data siswa nyata.
-   Sistem keamanan dan otorisasi backend produksi.
-   Consent digital, workflow review/approval, serta penyimpanan arsip
    Work.
-   Penyimpanan persisten melalui `localStorage`; prototype V1 memakai
    in-memory + mock data dan dapat kembali ke seed setelah reload.
-   Perancangan atau implementasi fungsi ketiga yang masih berstatus
    coming soon.
-   Fitur jejaring sosial seperti pertemanan, pesan pribadi, dan
    endorsement.
-   Akun login atau dashboard mandiri untuk Creator.
