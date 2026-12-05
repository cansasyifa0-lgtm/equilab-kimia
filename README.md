# EquiLab — E-LKM & Evaluasi Kesetimbangan Kimia

Aplikasi web pendamping praktikum OLabs untuk topik pergeseran kesetimbangan ion ferri dan ion tiosianat (kelas XI).

## Isi proyek
- `index.html` — struktur halaman dan konten.
- `styles.css` — desain responsif, warna, ilustrasi, dan animasi.
- `app.js` — navigasi, E-LKM, penyimpanan otomatis, evaluasi, serta interaksi materi dan animasi.

## Cara menjalankan di VS Code
1. Ekstrak ZIP ke folder komputer.
2. Buka Visual Studio Code.
3. Pilih **File → Open Folder**, lalu pilih folder `ChemEquilibrium_Companion`.
4. Buka `index.html`.
5. Jalankan dengan ekstensi **Live Server** (klik kanan `index.html` → **Open with Live Server**). Bisa juga membuka `index.html` langsung di browser, tetapi Live Server lebih disarankan.

Tidak perlu instalasi Node.js atau menjalankan perintah terminal.

## Alur penggunaan
1. Dari Beranda, klik **Buka Praktikum OLabs** untuk membuka simulasi resmi pada tab baru.
2. Siswa mengisi E-LKM secara berurutan: Identitas & tujuan → Predict → Observe → Explain → Kesimpulan.
3. Pada bagian Observe, siswa mencatat hasil yang benar-benar tampil di simulator OLabs.
4. Siswa mengerjakan 10 soal evaluasi pilihan ganda.
5. Guru dapat memilih **Mode pengguna → Guru** untuk melihat panduan pembelajaran dan aspek penilaian.

## Fitur
- E-LKM berbasis Predict–Observe–Explain (POE).
- Kolom pengamatan untuk larutan kontrol, penambahan FeCl3, KCNS, dan perlakuan lain yang ditampilkan pada OLabs.
- Halaman materi tambahan: kesetimbangan dinamis, homogen/heterogen, Kc/Kp, Qc, dan prinsip Le Chatelier.
- Animasi konseptual tiga level representasi yang dapat diubah berdasarkan kondisi sistem.
- Eksplorasi interaktif pengaruh konsentrasi, suhu, tekanan, dan katalis.
- Tutorial awal penggunaan OLabs dari membuka simulasi sampai mencatat pengamatan.
- Penguatan makroskopik, submikroskopik, dan simbolik.
- Autosave jawaban E-LKM menggunakan `localStorage` pada browser/perangkat yang sama.
- Evaluasi 10 soal dengan skor otomatis dan umpan balik per soal.
- Tombol cetak E-LKM / simpan sebagai PDF melalui dialog cetak browser.
- Mode siswa dan panduan guru.
- Tampilan responsif, ilustrasi, dan animasi ringan.

## Catatan akademik dan penggunaan
- Praktikum utama tetap dilakukan pada simulasi OLabs:  
  https://www.olabs.edu.in/?sub=73&brch=7&sim=423&cnt=1
- Aplikasi ini merupakan **pendamping** OLabs. Aplikasi ini tidak mengubah atau menyalin fungsi simulator OLabs.
- Isian pengamatan harus mengikuti hasil yang benar-benar dilihat siswa pada OLabs. Jangan mengarang hasil untuk perlakuan yang tidak dijalankan.
- Visual partikel pada halaman ini merupakan ilustrasi konseptual, bukan hasil pengukuran kuantitatif atau simulasi molekuler terkalibrasi.
- Skor evaluasi dihitung di browser. Jawaban tidak otomatis dikirim ke guru/server. Untuk pengumpulan data penelitian, peneliti perlu menetapkan prosedur pengumpulan dan penyimpanan data secara terpisah.
- Kunci jawaban evaluasi tersedia di kode `app.js`; mode guru bukan sistem autentikasi yang aman. Jangan gunakan aplikasi statis ini untuk menyimpan data pribadi sensitif.

## Pengembangan lanjutan
Untuk implementasi penelitian formal, sesuaikan redaksi instrumen, validasi isi soal, rubrik penilaian E-LKM, dan mekanisme pengumpulan data dengan instrumen yang telah disetujui dosen/pembimbing.


## Catatan materi tambahan
- Animasi partikel adalah model konseptual, bukan simulasi molekuler kuantitatif.
- Sistem Fe³⁺–SCN⁻ merupakan kesetimbangan ion dalam larutan. Pembahasan tekanan/volume diberikan sebagai konsep umum kesetimbangan gas, bukan perlakuan utama pada simulator ini.
- Arah pengaruh suhu pada sistem Fe³⁺–SCN⁻ harus ditetapkan berdasarkan data/rujukan termokimia yang tervalidasi; media tidak menebak arah pergeserannya.
- Langkah antarmuka OLabs ditulis secara umum karena tata letak dan label kontrol dapat berubah. Ikuti instruksi aktual pada halaman OLabs.
