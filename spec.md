# AbadiIlmu   Platform Edukasi Publik

## Deskripsi Aplikasi
Platform edukasi publik yang memungkinkan pengguna membuat dan memainkan kuis serta flashcard dengan semua data disimpan secara permanen di blockchain Internet Computer (ICP).

## Fitur Utama

### Autentikasi
- Integrasi Internet Identity (ICP) untuk login tanpa password
- Pengguna dapat mengakses platform dengan identitas terdesentralisasi

### Header dan Navigasi
- Header utama menampilkan logo AbadiIlmu di sisi kiri navigation bar
- Logo dapat diklik untuk kembali ke homepage
- Logo terlihat jelas dan styled dengan baik untuk mode terang dan gelap
- Spacing dan alignment yang profesional antara logo dan judul situs

### Galeri Publik
- Tampilan galeri kuis dan flashcard yang dapat diakses publik
- View "Trending" menampilkan konten populer
- View "Latest" menampilkan konten terbaru
- Search bar yang prominent untuk mencari kuis/flashcard

### Pembuatan Kuis
- Halaman "Buat Kuis" dengan form input:
  - Judul kuis
  - Pertanyaan dengan 4 pilihan jawaban
  - Pemilihan jawaban yang benar
  - Tombol "Tambah Pertanyaan" untuk menambah pertanyaan baru
- Validasi input: minimum 1 pertanyaan, maksimum 50 pertanyaan

### Bermain Kuis
- Halaman "Main Kuis" yang mengambil data kuis dari ICP
- Tampilan pertanyaan satu per satu
- Kalkulasi skor akhir setelah menyelesaikan kuis

## Penyimpanan Data Backend
- Semua data kuis dan flashcard disimpan 100% on-chain di canister ICP
- Data yang disimpan meliputi:
  - Informasi kuis (judul, pembuat, tanggal pembuatan)
  - Pertanyaan dan pilihan jawaban
  - Jawaban yang benar
  - Metadata untuk trending dan pencarian

## Desain UI
- Desain modern dan bersih dengan pendekatan mobile-first
- Warna utama: #00B8C6
- Tone yang ramah dan edukatif
- Bahasa konten: Bahasa Indonesia
- Hindari jargon blockchain/Web3 yang eksplisit dalam UI

## Teknologi
- Frontend: Next.js + Tailwind CSS + shadcn/ui
- Backend: Motoko untuk canister ICP
- Deployment: Vercel (frontend), ICP Network (backend)
