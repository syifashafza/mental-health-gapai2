// Durasi pengerjaan: 10 menit (600 detik) untuk 10 skala + 5 esai.
// Ubah ke 300 jika ingin menggunakan 5 menit.
export const TEST_DURATION_SECONDS = 600;

export const ADMIN_CREDENTIALS = {
  username: "admin@gapai.id",
  password: "gapai2026",
};

export const SCALE_OPTIONS = [
  { value: 1, label: "Tidak Pernah" },
  { value: 2, label: "Jarang" },
  { value: 3, label: "Kadang-kadang" },
  { value: 4, label: "Sering" },
  { value: 5, label: "Selalu / Hampir Selalu" },
];

export const SCALE_QUESTIONS = [
  {
    id: 1,
    indicator: "Manajemen waktu dan pengelolaan penundaan",
    question:
      "Saya memulai pekerjaan dengan cukup awal agar dapat menyelesaikannya sesuai tenggat waktu.",
  },
  {
    id: 2,
    indicator: "Prioritas kerja",
    question:
      "Saya menentukan urutan pekerjaan berdasarkan tingkat kepentingan dan batas waktu penyelesaiannya.",
  },
  {
    id: 3,
    indicator: "Strategi menghadapi kesulitan",
    question:
      "Ketika menghadapi tugas yang sulit atau lebih besar dari perkiraan, saya membaginya menjadi langkah-langkah yang lebih mudah dikerjakan.",
  },
  {
    id: 4,
    indicator: "Kemauan belajar, efikasi diri, dan help-seeking",
    question:
      "Ketika menerima tugas yang belum saya kuasai, saya berusaha mempelajarinya dan meminta arahan atau bantuan bila diperlukan.",
  },
  {
    id: 5,
    indicator: "Tanggung jawab dan tindak lanjut",
    question:
      "Saya memastikan tugas yang menjadi tanggung jawab saya ditindaklanjuti, termasuk pesan atau permintaan dari customer.",
  },
  {
    id: 6,
    indicator: "Inisiatif dan kepedulian terhadap tim",
    question:
      "Ketika pekerjaan saya selesai lebih awal, saya mencari pekerjaan lain yang perlu dikerjakan atau menawarkan bantuan sesuai kapasitas saya.",
  },
  {
    id: 7,
    indicator: "Kolaborasi dan adaptabilitas sosial",
    question:
      "Saya tetap bekerja sama secara profesional dengan rekan kerja yang memiliki kebiasaan atau karakter berbeda dari saya.",
  },
  {
    id: 8,
    indicator: "Empati dan dukungan tim",
    question:
      "Ketika melihat rekan kerja mengalami kesulitan, saya berusaha memahami situasinya dan menawarkan bantuan jika memungkinkan.",
  },
  {
    id: 9,
    indicator: "Komunikasi dan koordinasi",
    question:
      "Saya menyampaikan informasi, perkembangan, atau kendala pekerjaan kepada rekan maupun divisi lain yang berkaitan.",
  },
  {
    id: 10,
    indicator: "Ketelitian dan kontrol kualitas",
    question:
      "Saya memeriksa kembali hasil pekerjaan sebelum menyerahkannya atau mengirimkannya kepada pihak lain.",
  },
];

export const ESSAY_QUESTIONS = [
  {
    id: 11,
    competency: "Analisis Masalah & Manajemen Prioritas",
    question:
      "Anda memiliki beberapa tugas dengan tenggat waktu yang berdekatan. Di saat yang sama, ada permintaan baru yang perlu segera ditangani. Bagaimana Anda menentukan prioritas dan mengatur penyelesaiannya?",
    focus:
      "Menggali: penentuan urgensi dan kepentingan, pemeriksaan tenggat dan dampak, pemecahan tugas, komunikasi bila kapasitas tidak mencukupi, serta evaluasi progres.",
    guide:
      "Jawaban yang kuat menjelaskan cara mengurutkan tugas berdasarkan tenggat, dampak, dan urgensi; membuat rencana/langkah kerja; mengonfirmasi prioritas jika arahan bertabrakan; serta memberi kabar kepada pihak terkait jika ada risiko keterlambatan. Tidak harus menggunakan metode prioritas tertentu.",
  },
  {
    id: 12,
    competency: "Kemauan Belajar, Efikasi Diri & Help-Seeking",
    question:
      "Anda menerima tugas yang belum pernah dikerjakan dan merasa kemampuan Anda belum cukup. Apa yang akan Anda lakukan agar tugas tersebut tetap dapat diselesaikan dengan baik?",
    focus:
      "Menggali: efikasi diri yang realistis, kemauan belajar, inisiatif, dan keberanian meminta arahan.",
    guide:
      "Jawaban yang kuat menunjukkan kesediaan memahami tujuan dan instruksi, mengidentifikasi hal yang belum diketahui, mencari referensi atau contoh, meminta arahan kepada pihak yang tepat, mencoba secara bertahap, dan melaporkan kendala. Mengakui keterbatasan serta meminta bantuan bukan jawaban negatif; justru dapat menunjukkan tanggung jawab.",
  },
  {
    id: 13,
    competency: "Inisiatif, Empati & Kerja Sama Tim",
    question:
      "Anda telah menyelesaikan pekerjaan lebih awal, sedangkan Anda melihat rekan satu tim masih memiliki banyak pekerjaan. Apa yang akan Anda lakukan?",
    focus:
      "Menggali: inisiatif, empati, kerja sama, dan pemahaman batas tanggung jawab.",
    guide:
      "Jawaban yang kuat menyebutkan memeriksa kembali pekerjaan sendiri, melihat prioritas tim, menawarkan bantuan dengan sopan, dan memastikan pembagian tugas atau izin dari penanggung jawab bila diperlukan. Bantuan perlu tetap mempertimbangkan kapasitas dan tanggung jawab utama.",
  },
  {
    id: 14,
    competency: "Komunikasi Asertif & Koordinasi Lintas Divisi",
    question:
      "Anda mengetahui bahwa informasi penting dari divisi lain belum diterima, sehingga pekerjaan tim Anda terhambat. Bagaimana Anda menangani situasi tersebut?",
    focus:
      "Menggali: komunikasi asertif, koordinasi lintas divisi, pemecahan masalah, dan tindak lanjut.",
    guide:
      "Jawaban yang kuat berfokus pada mengklarifikasi informasi yang dibutuhkan, menghubungi pihak terkait melalui kanal yang sesuai, menyampaikan dampak dan tenggat secara jelas tanpa menyalahkan, mencatat tindak lanjut, dan melakukan eskalasi secara profesional jika hambatan belum terselesaikan.",
  },
  {
    id: 15,
    competency: "Refleksi Diri, Tanggung Jawab & Regulasi Emosi",
    question:
      "Ceritakan situasi ketika Anda melakukan kesalahan, mengalami kesulitan, atau menerima masukan dalam pekerjaan. Bagaimana Anda merespons dan apa yang Anda pelajari?",
    focus:
      "Menggali: tanggung jawab, refleksi diri, regulasi emosi, keterbukaan terhadap umpan balik, dan pembelajaran.",
    guide:
      "Jawaban yang kuat mengakui situasi secara proporsional, menjelaskan tindakan perbaikan, bersedia menerima masukan tanpa defensif berlebihan, serta menyebutkan pembelajaran atau langkah pencegahan agar hal serupa tidak terulang. Tidak perlu menuntut cerita pribadi yang sensitif.",
  },
];

export const SCALE_CATEGORIES = [
  {
    range: "1,00 – 1,80",
    min: 0,
    max: 1.8,
    level: "Frekuensi perilaku positif sangat rendah",
    badgeClass: "badge-severe",
  },
  {
    range: "1,81 – 2,60",
    min: 1.81,
    max: 2.6,
    level: "Frekuensi perilaku positif rendah",
    badgeClass: "badge-moderate",
  },
  {
    range: "2,61 – 3,40",
    min: 2.61,
    max: 3.4,
    level: "Frekuensi perilaku positif sedang",
    badgeClass: "badge-mild",
  },
  {
    range: "3,41 – 4,20",
    min: 3.41,
    max: 4.2,
    level: "Frekuensi perilaku positif tinggi",
    badgeClass: "badge-normal",
  },
  {
    range: "4,21 – 5,00",
    min: 4.21,
    max: 5.0,
    level: "Frekuensi perilaku positif sangat tinggi",
    badgeClass: "badge-normal",
  },
];

export const ESSAY_RUBRIC = [
  {
    score: 1,
    label: "1 — Sangat terbatas",
    summary: "Belum menunjukkan langkah yang relevan.",
    traits:
      "Tidak menjawab inti masalah, menyalahkan pihak lain tanpa solusi, atau tidak menjelaskan tindakan.",
  },
  {
    score: 2,
    label: "2 — Terbatas",
    summary: "Menunjukkan pemahaman awal, tetapi rencana kurang jelas.",
    traits:
      "Ada niat bertindak, namun langkah tidak spesifik atau belum mempertimbangkan komunikasi dan tindak lanjut.",
  },
  {
    score: 3,
    label: "3 — Cukup",
    summary: "Menawarkan langkah yang relevan dan dapat dilakukan.",
    traits:
      "Menjelaskan tindakan dasar, tetapi alasan, urutan, atau evaluasi hasil masih terbatas.",
  },
  {
    score: 4,
    label: "4 — Baik",
    summary: "Menunjukkan langkah terstruktur dan pertimbangan yang tepat.",
    traits:
      "Mengidentifikasi masalah, menentukan tindakan realistis, berkomunikasi, dan melakukan tindak lanjut.",
  },
  {
    score: 5,
    label: "5 — Sangat baik",
    summary: "Menunjukkan respons terstruktur, adaptif, dan reflektif.",
    traits:
      "Mempertimbangkan prioritas/dampak, sumber daya, koordinasi, risiko, evaluasi hasil, dan pembelajaran.",
  },
];