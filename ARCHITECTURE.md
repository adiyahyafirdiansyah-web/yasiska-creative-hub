# ARCHITECTURE --- Yasiska Creative Hub

## 1. Tujuan arsitektur

Membangun prototype frontend yang mudah dipahami, dapat diuji, dan tidak
mengunci proyek pada penyimpanan lokal jika kelak dipindahkan ke
backend.

Arsitektur harus sederhana. Jangan membangun microservices,
state-management kompleks, atau backend sebelum kebutuhan prototype
membutuhkannya.

## 2. Stack yang disepakati

-   React
-   Vite
-   TypeScript
-   Tailwind CSS
-   React Router
-   In-memory + mock data untuk penyimpanan prototype

Gunakan versi package yang kompatibel dan stabil pada saat proyek
dibuat. Jangan menambahkan library besar tanpa kebutuhan nyata.

## 3. Lapisan aplikasi

### Presentation layer

Tanggung jawab: - Pages. - Layouts. - Reusable components. - Forms. -
Visual states.

Komponen tidak boleh menyimpan aturan bisnis inti atau mengimpor fixture
mock secara langsung.

### Application layer

Tanggung jawab: - Pengelolaan Creator, Work, aset, kategori, dan
publikasi oleh Admin. - Memastikan Work yang masuk sudah dipilih dan
perizinannya diselesaikan di luar platform. - Menghapus Work ketika
diturunkan tanpa menghapus Creator secara otomatis. - Pengelolaan Mading
berada pada domain terpisah; detail workflow publikasi dan visibilitas
masih OPEN. - Validation and business rules. Creator tidak melakukan
submission melalui aplikasi dan bukan akun login.

### Data layer

Tanggung jawab: - Mock seed data. - Repository/service abstraction. -
In-memory adapter. - Data normalization untuk fixture.

### Future backend

Belum dibuat pada prototype. Jika proyek diadopsi: - Ganti adapter in-memory
dengan sumber data yang disetujui. - Tentukan autentikasi/otorisasi
produksi, database, penyimpanan media, backup, dan kebijakan privasi
sebelum implementasi. Provider belum diputuskan.

Persetujuan/izin karya diselesaikan di luar platform V1. Jangan
menambahkan consent record atau digital verification workflow.

## 4. Struktur folder yang disarankan

``` text
src/
  assets/
  components/
    ui/
    navigation/
    gallery/
    mading/
    dashboard/
  layouts/
    PublicLayout.tsx
    AdminLayout.tsx
  pages/
    public/
    auth/
    admin/
  data/
    mockCreators.ts
    mockWorks.ts
    mockMading.ts
  services/
    creatorService.ts
    workService.ts
    madingService.ts
    repository/
  hooks/
  types/
  utils/
  routes/
  styles/
  App.tsx
  main.tsx
```

Struktur dapat berkembang mengikuti kebutuhan. Jangan membuat file
kosong hanya untuk memenuhi diagram.

## 5. Data flow

Alur baca/tulis:

`Page / Component → Service → Repository abstraction → in-memory data`

Alur ini harus konsisten di halaman publik dan Admin. Data prototype
berasal dari mock seed dan tidak dipersistenkan lintas reload.

Contoh: - Admin menambahkan Work terpilih yang sudah siap dipublikasikan
melalui `workService`. - Showcase membaca Work yang ada dalam data V1
melalui service yang sama. - Penurunan Work menghapus Work dari data,
tanpa menghapus Creator secara otomatis. - Admin mengelola Mading
melalui domain/service terpisah.

Creator Management membaca dan mengubah Creator melalui
`creatorService`, yang memakai repository in-memory bersama dengan
`workService`. Creator yang masih memiliki relasi WorkCreator tidak
dapat dihapus. Mengedit Creator hanya mengubah record identitas dan
tidak mengubah Work atau relasinya.

Jangan membuat salinan daftar karya khusus untuk setiap halaman.

## 6. Akun dan akses

-   Hanya ada satu jenis akun pengelola: Admin.
-   Creator record tidak memiliki akun login.
-   Detail mekanisme autentikasi prototype belum diputuskan.
-   Autentikasi dan otorisasi produksi bukan fokus V1.
-   Jangan menyebut mock authentication atau frontend guard sebagai
    keamanan produksi.

## 7. Penyimpanan

Prototype menggunakan in-memory data dan mock seed. Data dapat kembali
ke seed awal setelah halaman dimuat ulang. Jangan menambahkan
localStorage, database, backend, cloud storage, atau layanan berbayar
sebagai fondasi V1.

Service/repository abstraction harus memisahkan UI dari sumber data
agar mekanisme penyimpanan dapat diganti di masa depan. Mekanisme
future-storage belum diputuskan.

## 8. Media dan file

Work dapat memiliki beberapa WorkAsset dengan format konseptual `image`,
`video`, `audio`, `document`, `text`, atau `link`. Website, aplikasi,
dan game belum termasuk cakupan Showcase V1. Setiap WorkAsset memiliki
`roles[]` terpisah dari format, dengan nilai `cover`, `final`,
`process`, dan `attachment`. Satu aset dicatat satu kali meskipun
memiliki beberapa role; maksimal satu aset per Work dapat memiliki role
`cover`, sedangkan beberapa aset dapat memiliki role `process` atau
`attachment`. Jangan menjadikan gambar sebagai syarat universal.

Source aset dapat berupa referensi file, URL eksternal, konten teks,
atau referensi konten lain sesuai format; bentuk teknisnya belum
ditentukan. Untuk demonstrasi, prioritaskan aset lokal yang tersedia
atau referensi konten yang sesuai. Jangan menganggap `localStorage`
sebagai penyimpanan media. Mekanisme upload, media storage, validasi per
format, batas ukuran, dan provider produksi belum ditentukan; jangan
memilih solusi penyimpanan secara implisit.

## 9. State dan error handling

-   Gunakan React state/hooks untuk state UI lokal.
-   Gunakan service untuk perubahan data lintas halaman.
-   Tampilkan loading, empty, success, dan error state yang sesuai.
-   Tangani data in-memory yang tidak valid dengan error yang jelas.
-   Jangan menyembunyikan error penting dengan fallback diam-diam.

## 10. Future migration

Jaga agar page dan komponen bergantung pada service/repository
abstraction, bukan pada detail penyimpanan. Dengan demikian, sumber data
dapat diganti tanpa menulis ulang seluruh UI.

Jangan mengklaim migrasi otomatis. Integrasi backend tetap memerlukan
implementasi dan pengujian tersendiri.
