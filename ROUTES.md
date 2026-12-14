# ROUTES --- Peta Navigasi Yasiska Creative Hub

## 1. Prinsip routing

-   Route publik dapat diakses tanpa login.
-   Creator adalah identitas data, bukan akun dan tidak memiliki route
    login atau dashboard.
-   Admin adalah satu-satunya jenis akun pengelola V1.
-   Fondasi UI Admin prototype menyediakan route baca-saja di bawah ini.
    Route ini bukan bukti autentikasi atau otorisasi.
-   Mekanisme autentikasi prototype dan autentikasi/otorisasi produksi
    tetap OPEN dan bukan bagian implementasi ini.
-   Jangan mendefinisikan route consent, review, approval, arsip Work,
    Student, atau Curator sebagai bagian V1.

## 2. Route publik

  Route             Halaman           Akses
  ----------------- ----------------- ---------------------------------
  `/`               Homepage          Guest
  `/explore`        Explore           Guest
  `/works/:id`      Work Detail       Guest; hanya Work yang ada dan dipublikasikan
  `/creators/:id`   Creator Profile   Guest; Creator harus memiliki minimal satu Work publik
  `/mading`         Mading            Guest
  `/mading/:slug` Mading Detail     Guest; aturan visibilitas posting OPEN
  `/about`          About             Guest
  `/login`          Login             Route aktual; mekanisme autentikasi Admin OPEN

## 3. Route Creator

Creator adalah record identitas yang terhubung ke Work melalui relasi
many-to-many, bukan role login. Creator Profile publik hanya tersedia
jika Creator memiliki minimal satu Work yang masih dipublikasikan.

Tidak ada route login, upload, dashboard, atau edit mandiri Creator.

## 4. Route Admin

Admin mengelola Creator, menambahkan dan mengelola Work siap publikasi,
aset, kategori, publikasi/penurunan, serta Mading.

Fondasi UI Admin prototype saat ini menyediakan:

  Route                              Halaman
  ---------------------------------  -------------------------------------------
  `/admin`                           Dashboard baca-saja
  `/admin/works`                     Daftar Work baca-saja
  `/admin/works/new`                 Form tambah Work
  `/admin/works/:id/edit`            Form edit dan hapus Work
  `/admin/creators`                  Creator Management: daftar, edit, dan hapus
  `/admin/creators/new`              Form tambah Creator
  `/admin/creators/:id/edit`         Form edit Creator

Dashboard menampilkan jumlah Work, jumlah Creator, dan beberapa Work
terbaru. Daftar Work menampilkan judul, kategori, Creator, dan jumlah
aset. Form Work mendukung create/update/delete melalui repository
in-memory; perubahan dibaca langsung oleh halaman publik selama aplikasi
berjalan. Daftar Creator menampilkan nama, kelas bila tersedia, dan
jumlah Work terkait, termasuk Creator tanpa Work. Creator dapat dibuat
dan diedit melalui repository yang sama. Creator yang memiliki Work
terkait ditampilkan bersama daftar Work tersebut dan tidak dapat
dihapus; Creator tanpa Work dapat dihapus setelah konfirmasi. Perubahan
profil tercermin pada halaman publik selama aplikasi berjalan. Detail
pengelolaan Mading tetap OPEN dan tidak termasuk route Admin UI yang
diimplementasikan pada tahap ini.

## 6. Navigasi utama

### Public navigation

-   Logo Yasiska → `/`
-   Explore → `/explore`
-   Mading → `/mading`
-   About → `/about`
-   Login → `/login`

Desktop: navigasi horizontal. Mobile: menu hamburger yang dapat
dioperasikan dengan keyboard dan touch.

### Admin navigation

Navigasi Admin prototype menyediakan Dashboard, Works, dan Creators.
Navigasi pengelolaan kategori, aset secara terpisah, dan Mading belum
ditetapkan dalam UI tahap ini.

## 7. Halaman status khusus

Sediakan penanganan untuk: - Not Found (404). - Work tidak ditemukan
atau sudah diturunkan. - Creator Profile tidak tersedia karena Creator
tidak memiliki Work publik. Penanganan posting Mading mengikuti aturan
visibilitas yang masih OPEN.

### Legacy route notes (superseded)

Route Student dashboard, Curator, `/admin/review`, dan halaman untuk
status pending/rejected/archived Work adalah rancangan lama dan bukan
bagian dari route contract V1.
