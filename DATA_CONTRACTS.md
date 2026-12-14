# DATA CONTRACTS --- Yasiska Creative Hub

Dokumen ini mendefinisikan kontrak konseptual aktif Fondasi Data V1.
Detail yang ditandai OPEN bukan schema siap implementasi. Model terdahulu
yang memakai Student account, Curator, consent digital, review status,
arsip Work, atau localStorage telah superseded; ringkasannya ada di
bagian Legacy.

## 1. ID dan timestamp

-   Semua entitas memiliki `id` unik.
-   Gunakan string ID yang stabil.
-   Timestamp disimpan sebagai ISO 8601 string.
-   Jangan menggunakan nama siswa sebagai ID.
-   Data contoh harus fiktif.

## 2. Creator

``` ts
type Creator = {
  id: string;
  name: string;
  class?: string;
  photo?: string;
  bio?: string;
  interests?: string[];
  portfolioUrl?: string;
};
```

Creator adalah record identitas dan bukan akun. Creator tetap tersimpan
meskipun tidak memiliki Work publik. Bio Profile publik hanya
ditampilkan jika Creator memiliki minimal satu Work yang masih
dipublikasikan. Creator tidak memiliki relasi autentikasi.

Data contoh harus sintetis. Jangan memasukkan data pribadi siswa nyata.

Admin dapat membuat, membaca, dan mengedit Creator. `name` wajib
memiliki isi setelah spasi di awal/akhir dihapus; `class`, `photo`,
`bio`, `interests`, dan `portfolioUrl` opsional. Jika `portfolioUrl`
diisi, nilainya harus berupa URL absolut HTTP/HTTPS yang valid tanpa
kredensial. Upload foto tidak tersedia; field `photo` hanya menyimpan
referensi yang dimasukkan Admin.

Creator boleh disimpan tanpa Work. Creator yang masih terhubung ke Work
melalui `WorkCreator` tidak dapat dihapus. Penghapusan Creator yang tidak
memiliki relasi Work tidak mengubah Work atau relasi lain. Mengedit data
Creator juga tidak mengubah Work atau `WorkCreator`.

## 3. Admin

``` ts
type AdminAccount = {
  id: string;
  displayName: string;
};
```

Hanya ada satu jenis akun pengelola pada V1: Admin. Bentuk akun dan
autentikasi prototype belum menjadi bagian kontrak data. Autentikasi dan
otorisasi produksi berada di luar fokus V1. Jangan menganggap mock
authentication sebagai keamanan produksi.

## 4. Work

``` ts
type WorkCategoryId = string;

type WorkAssetFormat =
  | "image"
  | "video"
  | "audio"
  | "document"
  | "text"
  | "link";

type WorkAssetRole = "cover" | "final" | "process" | "attachment";

type Work = {
  id: string;
  title: string;
  description?: string;
  createdAt?: string;
  categoryIds: WorkCategoryId[];
  assets: WorkAsset[];
};

type WorkCreator = {
  workId: string;
  creatorId: string;
  contribution?: string;
};

type WorkAsset = {
  id: string;
  workId: string;
  roles: WorkAssetRole[];
  format: WorkAssetFormat;
  title?: string;
  source: AssetSource; // string source validated by format-specific V1 rules below
  order: number;
};
```

Kategori V1: Desain Grafis, Ilustrasi, Fotografi, Motion, Kemasan,
Penulisan, dan Penelitian. Satu Work memiliki satu sampai tiga category
ID. Kategori ditentukan Admin berdasarkan substansi karya dan tidak
digabung dengan format aset. Representasi kategori/ID yang stabil masih
OPEN.

Work merupakan karya pilihan yang siap dipublikasikan. Work terhubung
dengan satu atau beberapa Creator melalui WorkCreator; satu Creator
dapat terhubung dengan banyak Work. Pasangan `workId` dan `creatorId`
tidak boleh duplikat. `contribution` opsional. Work wajib memiliki
minimal satu WorkAsset. Aset tidak harus berupa gambar.

Format aset V1 adalah `image`, `video`, `audio`, `document`, `text`, dan
`link`. Website, aplikasi, dan game belum termasuk cakupan Showcase.
Format dan role tidak saling menggantikan.

WorkAsset secara konseptual memiliki `id`, `workId`, `roles[]`,
`format`, `title` opsional, `source`, dan `order`. Role V1 adalah
`cover`, `final`, `process`, dan `attachment`. Satu aset dapat memiliki
beberapa role dan disimpan satu kali, misalnya `["cover", "final"]`.
Role bersifat opsional; `roles: []` valid dan tidak ada role default.
Maksimal satu WorkAsset per Work dapat mencakup role `cover`; beberapa
aset dapat memiliki role `process` atau `attachment`.

Validasi source untuk input Admin V1:

- `image`, `video`, `audio`, `document`, dan `link` wajib memiliki URL
  absolut yang valid dengan protokol `http:` atau `https:`. Protokol lain
  (termasuk `javascript:`) dan URL dengan kredensial ditolak.
- `text` wajib memiliki isi teks biasa yang tidak kosong.
- Source wajib tersedia sebelum WorkAsset dapat disimpan. Upload file
  belum tersedia.
- `AssetSource` tetap merupakan tipe domain konseptual yang dapat berisi
  string sesuai format; aturan ini tidak menetapkan provider atau
  mekanisme penyimpanan media. Upload, preview, metadata attachment, dan
  batas ukuran tetap belum ditentukan.

Seed prototype lama dapat berisi path lokal atau ID demo yang tidak
memenuhi validasi URL ini. Saat Work tersebut diedit, Admin harus
mengganti source dengan URL valid atau menghapus aset yang tidak lagi
digunakan sebelum menyimpan.

Process documentation opsional. V1 tidak mensyaratkan entitas
ProcessStep terpisah; aset ber-role `process` dapat mendukung
dokumentasi. Kebutuhan struktur narasi/tahapan tambahan masih OPEN.

Seleksi dan perizinan diselesaikan langsung di luar platform. Tidak ada
consent record, consent verification workflow, review status, approval
pipeline, rejected, atau archived untuk Work. Hanya Work yang
dipublikasikan disimpan di platform. Work yang diturunkan dihapus;
Creator tidak otomatis ikut dihapus.

### Legacy: model Work terdahulu (superseded)

Model terdahulu memakai sembilan WorkField, `fieldCategory` tunggal,
satu `studentId`, `coverImage`/`finalImage`, `processSteps` wajib,
status review/publication, consent digital, dan archive Work retained.
Model itu bukan kontrak aktif. Data lama hanya dapat dipetakan mengikuti
kebijakan migrasi V1 dan tidak boleh otomatis dipublikasikan atau
dihapus.

### Keputusan OPEN terkait Work dan aset

- Panjang dan validasi title, description, bio, serta field teks lain.
- Representasi category ID dan apakah kategori disimpan sebagai katalog
  atau nilai tetap.
- Bentuk field `class`, sumber foto yang diterima, serta bentuk
  penyuntingan `interests`.
- Preview masing-masing format, metadata attachment, batas ukuran, dan
  validasi konten media di luar validasi source URL/teks Admin V1.
- Apakah satu Work boleh memiliki beberapa aset `final`.
- Bagaimana `order` ditafsirkan.
- Apakah penghapusan Work memerlukan pemulihan sementara dan bagaimana
  menangani source aset yang digunakan oleh beberapa Work.
- Pemetaan data lama termasuk status, kategori, atribusi, dan aset.

## 5. Dokumentasi proses

Dokumentasi proses bersifat opsional. WorkAsset ber-role `process`
menampung aset proses. V1 belum menetapkan entitas atau struktur narasi
ProcessStep yang terpisah; jangan mewajibkan tahap proses.

### Legacy: ProcessStep (superseded)

Model lama memakai array `processSteps` dengan gambar per tahap. Ini
bukan persyaratan V1. Pertahankan data tersebut hanya selama migrasi
sampai setiap gambar dan keterangannya dapat dipetakan atau
dipertahankan sesuai keputusan migrasi.

## 6. Review log (legacy, tidak aktif di V1)

V1 tidak memiliki review log, status review, reviewer, atau keputusan
approval di dalam platform. Tipe `ReviewLog` dan alur Kurator dalam
dokumen lama adalah legacy dan tidak boleh dipakai sebagai kontrak aktif.

## 7. Mading

Mading adalah domain terpisah dari Work. Finalisasi field, kategori,
status, aturan publikasi/visibilitas, dan pengelolaan Admin masih OPEN
dalam Fondasi Data V1. Tipe berikut adalah **legacy/current prototype
reference only**, bukan schema kontrak final; pertahankan atau ubah
hanya setelah keputusan Mading dikonfirmasi.

``` ts
type MadingCategory =
  | "Agenda"
  | "Kesempatan"
  | "Prestasi"
  | "Artikel";

type MadingStatus = "draft" | "published" | "archived";

type MadingPost = {
  id: string;
  slug: string;
  title: string;
  category: MadingCategory;
  content: string;
  coverImage?: string;
  status: MadingStatus;
  authorId: string;
  deadline?: string;
  eventDate?: string;
  eventTime?: string;
  location?: string;
  organizer?: string;
  registrationUrl?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
};
```

## 8. Relasi

- Satu Creator dapat terhubung dengan banyak Work.
- Satu Work terhubung dengan satu atau beberapa Creator melalui
  WorkCreator.
- Setiap Work memiliki satu sampai tiga category ID.
- Setiap Work wajib memiliki minimal satu WorkAsset.
- Satu WorkAsset dicatat satu kali dan dapat memiliki beberapa role.
- `roles[]` boleh kosong; role tidak diwajibkan dan tidak memiliki nilai
  default.
- Maksimal satu WorkAsset per Work dapat mencakup role `cover`.
- Role `process` dan `attachment` dapat dimiliki beberapa WorkAsset.
- MadingPost adalah domain terpisah dan dikelola oleh Admin.

Creator dan kolaborator tidak memperoleh akun atau login otomatis dari
relasi WorkCreator. Hak pengelolaan data Creator/Work berada pada Admin.

## 9. Publikasi Work V1

- Data Work di platform hanya berisi karya yang dipilih, perizinannya
  selesai di luar platform, dan siap dipublikasikan.
- Seleksi, izin, dan keputusan publikasi bukan workflow digital.
- Tidak ada review status, consent record, approval status, rejected,
  atau archived untuk Work.
- Jika Work diturunkan, Work dihapus dari data platform. Creator tetap
  tersimpan dan tidak ikut dihapus otomatis.
- Tidak ada migrasi otomatis dari status lama `approved` menjadi Work
  publik; kelayakan data lama perlu diperiksa sebelum dipindahkan.

## 10. Status dan publikasi Mading (OPEN)

Status, aturan publikasi/visibilitas, dan pengelolaan Mading belum
ditetapkan dalam Fondasi Data V1. `MadingStatus` dan perilaku pada model
legacy di atas bukan aturan aktif.

## 11. Aturan visibilitas

- Semua Work yang ada dalam data platform V1 merupakan karya yang
  dipublikasikan dan eligible untuk Showcase.
- Creator Profile publik hanya tersedia jika Creator memiliki minimal
  satu Work yang masih dipublikasikan.
- Creator tanpa Work publik tetap tersimpan, tetapi profil publiknya
  tidak ditampilkan.
- Aturan visibilitas Mading masih OPEN; jangan menyamakan model atau
  status Mading dengan Work.

## 12. Validasi dasar

Work:

- `title` wajib; `description` dan tanggal pembuatan karya opsional.
- Satu Work wajib memiliki satu sampai tiga kategori dan satu atau
  beberapa Creator melalui WorkCreator.
- Contribution opsional; pasangan WorkCreator tidak boleh duplikat.
- Work wajib memiliki minimal satu WorkAsset.
- Setiap aset wajib memiliki format dan source yang valid sesuai aturan
  source per format di bagian Work.
- Role aset dan format harus tetap terpisah. Satu aset dapat memiliki
  beberapa role dan tidak diduplikasi; maksimal satu aset per Work
  mencakup role `cover`. Role opsional; `roles: []` diperbolehkan.
- Gambar bukan prasyarat universal; dokumentasi proses opsional.
- Seleksi/perizinan terjadi di luar platform; jangan memodelkan consent
  atau review digital.

Mading:

- Pertahankan model dan pengelolaannya terpisah dari Work sejauh sesuai
  kebutuhan Mading.
- Detail field, format konten, dan aturan publikasinya tetap OPEN untuk
  konfirmasi.

## 13. Perubahan kontrak

Jika field atau status baru diperlukan: 1. Jelaskan alasan kebutuhan. 2.
Periksa dampak ke service, halaman, dan seed data. 3. Perbarui dokumen
ini. 4. Perbarui tipe TypeScript dan pengujian. Jangan membuat bentuk
data berbeda pada setiap halaman.
