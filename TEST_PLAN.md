# TEST PLAN --- Yasiska Creative Hub

## 1. Tujuan pengujian

Memastikan prototype: - Menampilkan identitas dan karya secara
konsisten. - Memiliki navigasi yang berfungsi. - Menjaga pemisahan
pengalaman Guest dan Admin. - Menjalankan pengelolaan Showcase dan
Mading. - Menampilkan hanya Work yang dipublikasikan.

## 2. Public pages

### Homepage

-   Logo menuju homepage.
-   CTA Explore menuju `/explore`.
-   Tiga Selected Works tampil.
- Tujuh kategori V1 tampil: Desain Grafis, Ilustrasi, Fotografi, Motion,
  Kemasan, Penulisan, dan Penelitian.
-   Perilaku preview Mading mengikuti kontrak visibilitas setelah
    dikonfirmasi; aturan prototype saat ini bukan kriteria V1 final.
-   Navigasi desktop dan mobile berfungsi.

### Explore

-   Showcase hanya memuat Work terpilih yang sudah dipublikasikan.
-   Search judul, kreator, kategori bidang, dan metadata yang tersedia
    berfungsi.
-   Filter kategori memuat tujuh kategori V1.
-   Format asset tidak diperlakukan sebagai field category.
-   Kombinasi search dan filter berfungsi.
-   Sort order konsisten dan tidak acak saat reload.
-   Kartu menuju Work Detail.
-   Empty state tampil jika tidak ada hasil.

### Work Detail

-   Representasi utama sesuai dengan format aset; gambar bukan prasyarat
    untuk semua karya.
-   Semua kreator dan kontribusi yang tersedia terhubung dengan
    Creator yang benar melalui relasi many-to-many.
-   Multi-aset dan format campuran ditampilkan tanpa memaksakan satu
    layout visual.
-   Role dan format aset dibedakan.
-   Satu WorkAsset ber-role `cover` dan `final` tetap satu aset, bukan
    dua salinan.
-   Satu Work maksimal memiliki satu aset dengan role `cover`.
-   Banyak aset ber-role `process` dan `attachment` dapat ditampilkan.
-   Process steps opsional tampil sesuai data.
-   Creator Profile hanya tersedia jika Creator memiliki minimal satu
    Work publik.
-   Work yang diturunkan tidak lagi tersedia karena dihapus dari data.

### Creator Profile

-   Profil hanya tampil jika Creator memiliki minimal satu Work yang
    masih dipublikasikan.
-   Creator tanpa Work publik tetap tersimpan tetapi profil publiknya
    tidak tampil.
-   Karya yang tampil adalah Work publik yang terhubung melalui relasi
    Creator.
-   Tautan portofolio eksternal hanya muncul jika tersedia.

### Mading

-   Aturan visibilitas, kategori, pengurutan, dan field detail masih
    OPEN; jangan menetapkannya sebagai acceptance criteria V1.
-   Perilaku prototype terdahulu (misalnya hanya `published` yang tampil)
    dapat diuji sebagai legacy regression check bila masih berlaku, tetapi
    bukan kontrak final tanpa konfirmasi.

## 3. Admin access

-   Hanya ada satu jenis akun pengelola: Admin.
-   Creator tidak memiliki login atau dashboard.
-   Detail autentikasi prototype diuji hanya jika sudah ditentukan.
-   Jangan mengklaim autentikasi/otorisasi mock sebagai keamanan produksi.
-   Tidak ada ketergantungan data Showcase pada localStorage.

## 3.1 Admin UI foundation

-   `/admin` menampilkan jumlah Work, jumlah Creator, dan beberapa Work
    terbaru dari repository/service bersama.
-   `/admin/works` menampilkan judul, kategori, Creator, dan jumlah aset.
-   `/admin/creators` menampilkan nama, kelas bila tersedia, dan jumlah
    Work terkait, termasuk Creator tanpa Work.
-   Navigasi Dashboard, Works, dan Creators berfungsi pada desktop dan
    mobile.
-   Form Work membuat Work yang langsung muncul di data Showcase.
-   Form Work mengedit judul, deskripsi, kategori, Creator, serta aset
    yang sudah dan baru.
-   Hapus Work menghapus Work, seluruh WorkAsset dan relasinya, tetapi
    Creator terkait tetap tersimpan.
-   Validasi menolak judul/kategori/Creator kosong, Work tanpa aset,
    source kosong, URL selain HTTP/HTTPS, dan URL dengan kredensial.
-   Text memerlukan isi; role WorkAsset bersifat opsional dan dapat
    memuat beberapa nilai atau `[]`.
-   Perubahan Work terlihat pada Explore, Work Detail, dan Creator
    Profile setelah navigasi tanpa reload.
-   Creator Management menampilkan nama, kelas bila tersedia, dan
    jumlah Work terkait, termasuk Creator tanpa Work.
-   Creator dapat dibuat tanpa data opsional otomatis; nama wajib,
    portfolio URL opsional harus URL HTTP/HTTPS valid.
-   Creator dapat diedit; perubahan nama dan profil tampil pada Work
    Detail dan Creator Profile tanpa mengubah Work atau relasi.
-   Creator tanpa Work dapat dihapus setelah konfirmasi.
-   Penghapusan Creator yang masih terhubung ke Work ditolak dan dialog
    menampilkan judul Work terkait; Work dan relasi tidak berubah.
-   Creator tanpa Work tersimpan di Admin tetapi tidak memiliki profil
    publik.
-   Route Admin UI tidak boleh dianggap sebagai autentikasi atau
    otorisasi.

## 4. Pengelolaan Work oleh Admin

-   Admin dapat mengelola Creator dan memasukkan Work terpilih yang
    sudah siap dipublikasikan.
-   Satu Work dapat terkait dengan beberapa Creator; satu Creator dapat
    memiliki beberapa Work.
-   Pasangan Work-Creator tidak duplikat; contribution opsional.
-   Satu Work memiliki satu sampai tiga kategori dari daftar V1.
-   Format aset hanya image, video, audio, document, text, atau link.
-   Website, aplikasi, dan game tidak diperlakukan sebagai format/
    cakupan Showcase V1.
-   Aset dengan format berbeda dapat dikaitkan pada satu Work; gambar
    tidak wajib.
-   Role aset dan format diuji sebagai klasifikasi terpisah.
-   Satu aset dengan roles `cover` dan `final` tersimpan/ditampilkan
    satu kali.
-   Work tidak dapat memiliki lebih dari satu aset dengan role `cover`.
-   Beberapa aset dapat memiliki role `process` dan `attachment`.
-   Dokumentasi proses boleh tidak ada.
-   Penurunan Work menghapus Work; Creator tetap ada.
-   Tidak ada consent-record, digital approval, review log, status
    rejected, atau archive Work.

## 5. Admin workflow

-   Admin mengelola Creator, Work, aset, kategori, publikasi/penurunan,
    dan Mading.
-   CRUD Creator dan Work memakai repository in-memory bersama; detail
    autentikasi Admin tetap mengikuti keputusan OPEN.

## 6. Mading management

-   Mading menggunakan domain/model dan service terpisah dari Work.
-   Pengujian visibilitas dan create/edit/preview/publish mengikuti
    kontrak final Mading setelah detail yang masih OPEN disepakati.

## 7. Persistence dan data

-   Prototype menggunakan in-memory + mock data.
-   Data dapat kembali ke seed awal setelah halaman dimuat ulang.
-   Tidak ada localStorage, database, atau layanan penyimpanan eksternal
    sebagai fondasi V1.
-   Service/repository abstraction menjadi jalur akses data untuk UI.
-   Tidak ada data pribadi siswa asli.
-   Creator bukan akun.

## 8. Responsive checks

Periksa setidaknya: - Desktop lebar. - Laptop. - Tablet. - Mobile
sempit. Uji Work Detail yang berisi aset teks/non-gambar serta
kolaborator agar layout tidak mengasumsikan satu gambar atau satu
kreator.

Pastikan: - Tidak ada horizontal overflow. - Grid berubah sesuai
lebar. - Navigasi mobile berfungsi. - Form dapat digunakan pada layar
kecil. - Halaman pengelolaan Admin (jika ditetapkan) dapat dibaca dan
dioperasikan. - Gambar tidak terpotong secara merusak.

## 9. Accessibility checks

-   Semantic heading hierarchy.
-   Keyboard navigation.
-   Focus state terlihat.
-   Form memiliki label.
-   Pesan error dapat dikenali.
-   Alt text tersedia untuk gambar informatif.
-   Status tidak dibedakan hanya melalui warna.
-   Reduced motion dihormati.

## 10. Technical checks

Jalankan script yang tersedia pada proyek: - Typecheck. - Lint. -
Build. - Unit/integration tests jika sudah disiapkan.

Jangan mengklaim tes berhasil jika perintahnya belum dijalankan. Catat
tes yang belum tersedia.

## 11. Acceptance scenario utama

1.  Buka homepage sebagai Guest.
2.  Gunakan data mock sintetis yang telah ditetapkan sebagai Work publik.
3.  Verifikasi satu Work dengan beberapa Creator, satu sampai tiga
    kategori, dan beberapa WorkAsset lintas format.
4.  Verifikasi reuse satu WorkAsset dengan roles `cover` dan `final`,
    tanpa membuat duplikasi; pastikan batas satu cover per Work.
5.  Buka Explore dan Work Detail; periksa representasi sesuai format,
    role aset, atribusi, serta proses bila tersedia.
6.  Pastikan Creator Profile hanya tampil jika Creator memiliki minimal
    satu Work publik. Creator tanpa Work publik tetap tersimpan.
7.  Turunkan/hapus satu Work; pastikan Work hilang dari data dan
    Creator tidak ikut terhapus.
8.  Pastikan Mading dibaca melalui domain terpisah. Uji aturan
    visibilitas hanya setelah kontrak final Mading ditetapkan.

Skenario ini merupakan tes integrasi terpenting bagi prototype. Tidak
ada skenario consent digital, review, approval pipeline, atau archive
Work pada V1.
