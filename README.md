# Jadwal Kuliah — Tugas Praktikum Pemrograman Mobile

Aplikasi React Native (Expo SDK 54) untuk menampilkan jadwal kuliah, dibangun
sesuai ketentuan tugas "Handling Lists & Data Rendering". Semua data bersifat
statis (hardcode), dan setiap halaman menerapkan satu teknik rendering list
yang berbeda: `.map()`, `FlatList`, dan `SectionList`.

## Cara menjalankan

```bash
npm install
npx expo start
```

Lalu scan QR code dengan aplikasi **Expo Go**, atau tekan `a` / `i` untuk
membuka di emulator Android/iOS.

> Proyek ini dibuat dan dites dengan Expo SDK 54 (`expo ~54.0.0`,
> `react-native 0.81.5`, `react 19.1.0`).

## Struktur proyek

```
App.js                        # Root app + bottom tab navigator
src/
  data/
    matkul.js                 # Data statis mata kuliah (untuk halaman .map())
    pertemuan.js               # Data statis daftar pertemuan (untuk FlatList)
    jadwal.js                 # Data statis jadwal per hari (untuk SectionList)
  screens/
    RingkasanScreen.js        # Halaman 1 — Ringkasan Mata Kuliah (.map())
    PertemuanScreen.js        # Halaman 2 — Daftar Pertemuan (FlatList)
    JadwalScreen.js           # Halaman 3 — Jadwal Mingguan (SectionList)
  components/
    ScreenHeader.js           # Header hijau di tiap halaman
    Badge.js                  # Label "Teori" / "Praktikum"
  theme/
    colors.js                 # Palet warna bertema alam & fresh
```

## Pemenuhan ketentuan tugas

**A. Ringkasan Mata Kuliah (`.map()`)**
- `RingkasanScreen.js` merender array `matkul` dengan `matkul.map(...)`.
- Setiap kartu menampilkan nama matkul, kode, jumlah SKS, dan dosen pengampu.
- `key` unik memakai `item.kode`.

**B. Daftar Pertemuan (`FlatList`)**
- `PertemuanScreen.js` berisi 14 item pertemuan (≥ 10 sesuai ketentuan).
- Menampilkan nama matkul, pertemuan ke-, topik, dan tanggal.
- Keempat props wajib sudah diimplementasikan:
  - `keyExtractor` → `item.id`
  - `ItemSeparatorComponent` → garis pemisah antar item
  - `ListHeaderComponent` → judul & ringkasan jumlah pertemuan
  - `ListEmptyComponent` → tampilan saat data kosong (coba ganti
    `DATA_PERTEMUAN` di `PertemuanScreen.js` menjadi `[]` untuk melihatnya)

**C. Jadwal per Hari (`SectionList`)**
- `JadwalScreen.js` mengelompokkan jadwal berdasarkan hari (Senin–Jum'at).
- Setiap item menampilkan nama matkul, ruangan, dan jam mulai–selesai.
- Header seksi (nama hari) memakai gaya berbeda: latar hijau tua, huruf
  kapital, dan sticky saat discroll agar mudah dibedakan dari item biasa.

## Sumber data

Data mata kuliah dan jadwal mengikuti jadwal kuliah semester berjalan yang
diberikan (Machine Learning, Pemrograman Mobile, Routing & Switching,
Implementasi & Pengujian Perangkat Lunak, Big Data, dan Natural Language
Processing). Data pertemuan dibuat sebagai contoh topik per minggu karena
tidak tercantum pada jadwal asli — silakan sesuaikan isinya di
`src/data/pertemuan.js`.
