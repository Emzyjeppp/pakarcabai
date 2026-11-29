# PakarCabai: Sistem Pakar Diagnosis Penyakit Tanaman Cabai

Aplikasi web sistem pakar berbasis aturan untuk membantu identifikasi awal penyakit tanaman cabai menggunakan metode Forward Chaining. Proyek ini disusun untuk memenuhi Tugas 3 Mata Kuliah Kecerdasan Artifisial.

Demo langsung (GitHub Pages): [https://jeppp.is-a.dev/pakarcabai/](https://jeppp.is-a.dev/pakarcabai/)

## Ruang Lingkup dan Fitur

Aplikasi memadukan alur pengalaman pengguna (UX) konsultasi bertahap dengan antarmuka sistem desain AgroClinical Precision:

- **Beranda**: Ringkasan sistem pakar, status mesin inferensi, akses cepat fitur, ringkasan sesi terakhir, serta batasan sistem.
- **Konsultasi (Forward Chaining Wizard + Kamera Spesimen)**: Pertanyaan gejala satu per layar yang mengikuti pohon keputusan, disertai panduan pengamatan, tombol kembali/reset, tombol skenario uji cepat (`TC-01` sampai `TC-07`), panel *Working Memory* langsung, serta fitur kamera peramban (`getUserMedia` dan unggah foto) dengan pra-pemeriksaan warna piksel HSV di Canvas untuk mengarahkan cabang pertanyaan awal.
- **Hasil Diagnosis dan Fallback**: Menampilkan dugaan penyakit (`P001` sampai `P005`), gejala pendukung, aturan `IF-THEN` yang aktif, dan saran penanganan awal; atau menampilkan pesan bahwa fakta belum memenuhi aturan apabila ada premis yang tidak terpenuhi.
- **Daftar Penyakit**: Katalog 5 penyakit tanaman cabai lengkap dengan filter kategori, pencarian, saran penanganan awal, serta panel perbandingan pembeda antara Layu Fusarium (`P003`) dan Layu Bakteri Ralstonia (`P005`).
- **Riwayat Konsultasi**: Penyimpanan riwayat sesi di peramban (`localStorage`), filter status, pratinjau bukti inferensi, dan opsi cetak atau simpan PDF.
- **Tentang dan Metode**: Penjelasan alur Forward Chaining dalam 4 langkah interaktif, tabel aturan produksi `R1-R5`, dan sumber literatur.
- **Login & Panel Admin (Mode Demo Lokal)**: Simulasi akses *Knowledge Engineer* untuk melihat ringkasan statistik, mengekspor log konsultasi (CSV/JSON), serta mengubah data penyakit, pertanyaan gejala, dan aturan Forward Chaining secara lokal (`localStorage` dan `sessionStorage`).

## Akun Demo Admin

Untuk mencoba fitur manajemen basis pengetahuan di halaman **Masuk Admin**:

- **Username**: `admin`
- **Kata Sandi**: `pakarcabai2026`

Autentikasi dan perubahan data Admin berjalan secara lokal di peramban untuk keperluan simulasi GitHub Pages (tanpa server backend). Gunakan tombol **Reset Default Laporan** di Panel Admin untuk mengembalikan aturan ke konfigurasi awal.

## Basis Pengetahuan dan Aturan Produksi

Data penyakit mengacu pada klasifikasi Alindi et al. (2023), sedangkan 15 indikator gejala terpilih (`G1-G3`, `G9-G11`, `G13-G15`, `G21-G23`, `G24-G26`) mengikuti penomoran tabel keputusan Nazelliana et al. (2025):

| Rule | Premis Gejala (IF) | Kode Penyakit | Kesimpulan (THEN) |
| --- | --- | --- | --- |
| R1 | G9 AND G10 AND G11 | P001 | Busuk buah antraknosa |
| R2 | G13 AND G14 AND G15 | P002 | Bercak daun Cercospora |
| R3 | G21 AND G22 AND G23 | P003 | Layu Fusarium |
| R4 | G1 AND G2 AND G3 | P004 | Virus kuning |
| R5 | G24 AND G25 AND G26 | P005 | Layu bakteri Ralstonia |

### Sumber Pengetahuan (2022-2025)

1. Supriatin, Asharudin, F., & Kusumarini, N. (2022). Implementasi metode forward chaining untuk mendiagnosa hama dan penyakit tanaman cabai rawit. *Seminar Nasional CORISINDO 2022*, 533-538.
2. Alindi, D. Y., Idmayanti, R., & Lestari, T. (2023). Penerapan sistem pakar diagnosa penyakit pada tanaman cabai menggunakan metode forward chaining berbasis Android. *JITSI*, 4(2), 74-81.
3. Yasin, A. F., Mujiyono, S., & Rohman, A. (2024). Sistem pakar diagnosa hama dan penyakit tanaman bawang merah dan cabai menggunakan metode forward chaining. *Multimatrix*, 6(1), 1-9.
4. Nazelliana, D., Nurcahya, S. D., & Purwanti. (2025). Sistem pakar diagnosis penyakit tanaman varietas cabai rawit menggunakan metode forward chaining. *Jurnal Nasional Komputasi dan Teknologi Informasi*, 8(6).

## Skenario Uji Simulasi

Seluruh 7 skenario uji berikut dapat dijalankan langsung melalui tombol uji cepat di halaman Konsultasi:

| ID Uji | Skenario | Jalur Jawaban | Hasil Sistem |
| --- | --- | --- | --- |
| TC-01 | Antraknosa (R1) | G9=Ya, G10=Ya, G11=Ya | P001 Busuk buah antraknosa |
| TC-02 | Cercospora (R2) | G9=Tidak, G13..G15=Ya | P002 Bercak daun Cercospora |
| TC-03 | Virus kuning (R4) | G9=Tidak, G13=Tidak, G1..G3=Ya | P004 Virus kuning |
| TC-04 | Layu Fusarium (R3) | G9,G13,G1=Tidak, G21..G23=Ya | P003 Layu Fusarium |
| TC-05 | Layu Ralstonia (R5) | G9,G13,G1,G21=Tidak, G24..G26=Ya | P005 Layu bakteri Ralstonia |
| TC-06 | Fakta belum lengkap | G9=Ya, G10=Ya, G11=Tidak | Belum memenuhi aturan diagnosis |
| TC-07 | Semua gejala tidak | G9,G13,G1,G21,G24=Tidak | Belum memenuhi aturan diagnosis |

## Struktur Repositori

| Path | Keterangan |
| --- | --- |
| `index.html` | Struktur utama aplikasi web PakarCabai (Tailwind CSS + Material Symbols) |
| `app.js` | Mesin inferensi Forward Chaining, data gejala/penyakit, dan rendering 5 halaman |
| `Dokumen_UX_PakarCabai.docx` | Dokumen spesifikasi UX, copywriting 15 pertanyaan, dan wireframe fungsional |
| `Simulasi_UX_PakarCabai.html` | Prototipe simulasi UX mandiri (offline) |
| `Laporan_Sistem_Pakar_PakarCabai.docx` | Laporan analisis dan perancangan sistem pakar PakarCabai |
| `stitch_mobile_web_app_ui_ux_design_system/` | Aset desain UI acuan awal dari tim UI |
| `.agent/skills/` | Konfigurasi skill dari `devflow-rules` |

## Menjalankan Secara Lokal

Aplikasi tidak memerlukan proses build. Buka langsung `index.html` di peramban modern, atau jalankan server statis lokal:

```powershell
python -m http.server 8080
```

Lalu akses `http://localhost:8080`.

## Batasan Sistem

Rancangan dan simulasi ini disusun untuk kebutuhan akademik sebagai alat bantu konsultasi awal. Basis pengetahuan masih dibatasi pada 5 penyakit dan 15 gejala tanpa pengujian sampel lapangan maupun validasi langsung dari pakar fitopatologi, sehingga tidak mengklaim tingkat akurasi diagnosis tertentu. Fitur kamera menjalankan analisis warna piksel (HSV) secara lokal di peramban untuk membantu memilih cabang pertanyaan awal; kesimpulan akhir tetap ditentukan oleh aturan Forward Chaining berdasarkan jawaban pengguna. Konfirmasi dengan petugas pertanian lapangan tetap diperlukan sebelum tindakan pengendalian kimiawi.
