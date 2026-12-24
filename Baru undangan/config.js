/* =====================================================
   CONFIG.JS — SATU-SATUNYA FILE YANG PERLU ANDA EDIT
   Semua teks, foto, tanggal, dan rekening ada di sini.
   Foto default memakai gambar contoh (picsum). Ganti dengan
   file Anda, mis. "assets/images/cover.jpg".
   ===================================================== */
const CONFIG = {
  // Tanggal & jam akad (format: TAHUN-BULAN-TANGGALTJAM:MENIT+07:00 untuk WIB)
  weddingDate: "2027-03-20T08:00:00+07:00",

  // Foto utama
  coverPhoto: "foto/2.jfif",   // halaman pembuka (gerbang)
  heroPhoto: "foto/1.jfif",    // foto besar dengan nama & tanggal
  heartPhotos: ["foto/5.jfif", "foto/6.jfif"], // dua foto bentuk hati di bawah hero
  detailPhoto: "foto/3.jfif",  // foto bulat dengan bingkai mandala
  venuePhoto: "foto/8.jfif",   // foto bentuk kuas di bagian program
  closingPhoto: "foto/5.jfif",

  // Mempelai
  groom: {
    nick: "Rizky", full: "Rizky Pratama, S.T.",
    parents: "Putra dari Bapak Hendra & Ibu Sari",
    bio: "Seorang insinyur yang tenang, gemar mendaki gunung dan menyeduh kopi.",
    photo: "" // kosongkan jika tidak ada foto pribadi
  },
  bride: {
    nick: "Amelia", full: "Amelia Putri, S.Ds.",
    parents: "Putri dari Bapak Surya & Ibu Dewi",
    bio: "Seorang desainer yang hangat, pencinta buku, bunga, dan hujan sore hari.",
    photo: ""
  },

  // Kata pembuka & penutup
  quote: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan untukmu agar kamu merasa tenteram kepadanya. (QS. Ar-Rum: 21)",
  heroLine: "Dua hati, satu perjalanan, dan selamanya dimulai hari ini.",
  openingText: "Dengan memohon rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada hari bahagia kami.",
  closingText: "Terima kasih atas doa dan kehadiran Anda. Kebahagiaan kami akan terasa lengkap bersama Anda.",

  // Acara (tambah/hapus blok sesuai kebutuhan)
  events: [
    { title: "Akad Nikah", icon: "heart-handshake",
      start: "2027-03-20T08:00:00+07:00", end: "2027-03-20T10:00:00+07:00",
      timeLabel: "08.00 – 10.00 WIB",
      place: "Masjid Al-Ikhlas", address: "Jl. Melati No. 12, Tangerang, Banten",
      maps: "https://maps.google.com/?q=Tangerang" },
    { title: "Resepsi", icon: "wine",
      start: "2027-03-20T11:00:00+07:00", end: "2027-03-20T14:00:00+07:00",
      timeLabel: "11.00 – 14.00 WIB",
      place: "Gedung Mawar Ballroom", address: "Jl. Anggrek No. 5, Tangerang, Banten",
      maps: "https://maps.google.com/?q=Tangerang" }
  ],

  // Kisah cinta (timeline)
  story: [
    { date: "2019", title: "Pertemuan Pertama", text: "Kami bertemu di sebuah acara kampus. Satu obrolan singkat tentang buku berubah menjadi percakapan panjang.", photo: "foto/7.jfif" },
    { date: "2021", title: "Awal Hubungan", text: "Dari teman diskusi menjadi teman perjalanan. Kami belajar saling menunggu dan saling percaya.", photo: "foto/6.jfif" },
    { date: "2026", title: "Lamaran", text: "Di bawah langit senja, Rizky meminta Amelia menjadi teman hidupnya. Jawabannya: iya.", photo: "foto/3.jfif" },
    { date: "2027", title: "Menuju Hari Bahagia", text: "Kini kami siap melangkah ke pernikahan dan memulai bab baru bersama.", photo: "foto/4.jfif" }
  ],

  // Galeri (tambah URL/path foto sebanyak yang Anda mau)
  gallery: ["foto/1.jfif", "foto/8.jfif", "foto/2.jfif", "foto/3.jfif", "foto/4.jfif", "foto/5.jfif", "foto/6.jfif", "foto/7.jfif"],

  // Hadiah digital
  gifts: [
    { bank: "BCA", number: "1234567890", name: "Rizky Pratama" },
    { bank: "Mandiri", number: "9876543210", name: "Amelia Putri" }
  ],
  qrImage: "assets/images/qris.png", // taruh gambar QR Anda di sini (kosongkan "" jika tidak ada)
  giftAddress: "Kirim kado fisik ke: Jl. Melati No. 12, Tangerang, Banten",

  // Musik: letakkan file mp3 di assets/audio/
  music: { file: "assets/audio/thank-god-i-found-you.mp3", volume: 0.6 },

  // Penyimpanan RSVP & ucapan
  // provider: "local" (uji coba, tersimpan di browser) atau "supabase"
  // Cara setup Supabase ada di README.md
  backend: { provider: "local", supabaseUrl: "", supabaseKey: "", table: "rsvp" }
};