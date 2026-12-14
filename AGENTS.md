# AGENTS.md --- Instruksi Kerja untuk AI Coding Agent

Dokumen ini menjadi aturan kerja utama bagi GitHub Copilot dan AI coding
agent lain ketika mengerjakan Yasiska Creative Hub.

## 1. Konteks proyek

Yasiska Creative Hub adalah platform ekosistem kreatif siswa DKV SMK
Yasiska. Fungsi produk: - Showcase karya pilihan yang telah melalui
kurasi. - Dokumentasi proses kreatif bila tersedia. - Mading digital
sebagai pusat informasi dan publikasi kreatif sekolah. - Fungsi ketiga
berstatus Coming Soon dan belum didefinisikan.

Creator adalah data identitas kreator, bukan akun login. Hanya ada satu
jenis akun pengelola, yaitu Admin. Seleksi dan perizinan karya dilakukan
langsung di luar platform; Admin memasukkan karya yang sudah siap
dipublikasikan.

Prototype ini dibuat untuk demonstrasi dan evaluasi konsep. Jangan
menganggapnya sebagai sistem sekolah produksi.

## 2. Urutan sumber kebenaran

Sebelum mengerjakan fitur, baca dokumen berikut: 1. `PRD.md` --- tujuan,
pengguna, ruang lingkup, dan kebutuhan produk. 2. `DECISIONS.md` ---
keputusan yang sudah ditetapkan. 3. `DESIGN_SYSTEM.md` --- identitas
visual dan aturan UI. 4. `ROUTES.md` --- daftar route dan akses. 5.
`ARCHITECTURE.md` --- pembagian tanggung jawab kode. 6.
`DATA_CONTRACTS.md` --- bentuk data dan aturan status. 7.
`IMPLEMENTATION_PLAN.md` --- urutan pengerjaan. 8. `TEST_PLAN.md` ---
kriteria verifikasi.

Jika instruksi baru bertentangan dengan keputusan yang tercatat, jangan
diam-diam mengganti keputusan. Jelaskan konflik dan minta konfirmasi.

## 3. Aturan implementasi

-   Periksa struktur dan kode yang sudah ada sebelum mengubah file.
-   Jangan menimpa atau menghapus pekerjaan yang sudah ada tanpa
    menjelaskan dampaknya.
-   Implementasikan satu tahap atau satu fitur dalam satu waktu.
-   Gunakan TypeScript dan tipe data yang didefinisikan bersama.
-   Gunakan komponen UI yang dapat dipakai ulang.
-   Gunakan service/repository abstraction untuk akses data; UI tidak
    mengimpor fixture secara langsung.
-   Prototype menggunakan in-memory + mock data. Data dapat kembali ke
    seed awal setelah reload; jangan menggunakan `localStorage` sebagai
    fondasi penyimpanan atau menghubungkan layanan eksternal/berbayar.
-   Gunakan satu sumber data bersama untuk halaman publik dan Admin.
-   Hindari duplikasi mock data dan logika bisnis.
-   Jangan membuat tombol atau tautan palsu. Setiap kontrol interaktif
    harus memiliki perilaku yang jelas.
-   Jangan menambahkan fitur yang tidak tercantum dalam PRD tanpa alasan
    dan persetujuan.
-   Jangan mengubah arah visual hanya karena preferensi generatif AI.
-   Utamakan kode yang mudah dipahami dan dipelihara daripada abstraksi
    yang berlebihan.

## 4. Aturan desain

Arah visual: minimal, editorial, kontemporer, hangat, dan berorientasi
pada karya.

-   Putih dan warm white menjadi warna dominan.
-   Oranye hanya aksen dan ambient glow, bukan bidang besar yang
    mendominasi.
-   Playfair Display digunakan selektif untuk display/editorial heading.
-   Manrope digunakan untuk UI dan body text.
-   Pertahankan whitespace, grid rapi, dan hierarki informasi.
-   Hindari cyberpunk, neon, tactical/military, glassmorphism, dekorasi
    berlebihan, dan animasi yang tidak memiliki fungsi.
-   Jangan memotong karya seni secara otomatis jika crop menghilangkan
    informasi penting.
-   Pastikan tampilan responsif dan aksesibel.

## 5. Aturan data dan keamanan prototype

-   Semua data siswa harus fiktif/sintetis.
-   Jangan meminta atau memasukkan NIS, password, alamat, tanggal lahir,
    atau data pribadi siswa asli.
-   Creator tidak memiliki akun login. Hanya Admin merupakan jenis akun
    pengelola pada V1; detail autentikasi produksi berada di luar scope.
-   Seleksi dan perizinan dilakukan langsung di luar platform. Jangan
    membuat consent workflow, bukti consent digital, atau approval
    pipeline.
-   Showcase hanya berisi Work pilihan yang sudah siap dipublikasikan.
    Creator Profile publik hanya tersedia jika Creator memiliki minimal
    satu Work yang masih dipublikasikan.
-   Karya yang diturunkan dihapus dari data platform; Creator tetap
    disimpan. Jangan menambahkan status review atau arsip karya.
-   Detail aturan visibilitas dan publikasi Mading masih OPEN; jangan
    mengasumsikan status atau aturan publikasi tertentu sebelum
    dikonfirmasi.
-   Informasi profil publik dibatasi pada nama tampilan, kelas, foto,
    bio, minat kreatif, serta tautan portofolio eksternal opsional yang
    sesuai spesifikasi. Data contoh harus sintetis; jangan memasukkan
    data pribadi siswa nyata.

## 6. Aturan workflow karya

Aturan kurasi dan publikasi:

-   Admin hanya memasukkan karya yang sudah dipilih dan perizinannya
    sudah diselesaikan secara langsung di luar platform.
-   Work terhubung ke satu atau beberapa Creator melalui relasi
    many-to-many. Creator bukan akun.
-   Kategori V1: Desain Grafis, Ilustrasi, Fotografi, Motion, Kemasan,
    Penulisan, dan Penelitian. Satu Work memiliki satu sampai tiga
    kategori; kategori bukan format aset.
-   Format aset V1: `image`, `video`, `audio`, `document`, `text`, dan
    `link`. Website, aplikasi, dan game belum termasuk cakupan.
-   WorkAsset menggunakan `roles[]` terpisah dari format: `cover`,
    `final`, `process`, `attachment`. Satu aset disimpan sekali meskipun
    memiliki beberapa role. Setiap Work maksimal memiliki satu aset
    dengan role `cover`; beberapa aset dapat memiliki role `process` atau
    `attachment`.
-   Work yang diturunkan dihapus dari data platform, tetapi Creator
    tidak otomatis ikut dihapus. Jangan menambahkan status review atau
    archived untuk Work.
-   Proses kreatif bersifat opsional. Jangan mewajibkan gambar sebagai
    representasi utama.

## 7. Cara bekerja dan melaporkan hasil

Untuk setiap tugas: 1. Ringkas pemahaman tugas. 2. Sebutkan file yang
akan dibuat/diubah. 3. Periksa dependensi dan pola kode yang sudah ada.
4. Implementasikan perubahan sekecil mungkin. 5. Jalankan pemeriksaan
yang relevan (typecheck, lint, build, atau test jika tersedia). 6.
Laporkan file yang berubah, hasil pemeriksaan, dan keterbatasan yang
tersisa.

Jika detail ditandai OPEN DECISION atau belum ditentukan, jangan
memutuskan atau mengimplementasikannya diam-diam. Jelaskan dampaknya
dan minta konfirmasi pemilik proyek. Jangan mengarang keputusan produk
baru.
