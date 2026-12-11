import React, { useState } from "react";
import { TEST_DURATION_SECONDS } from "../data/testData";
import { formatTime } from "../utils/scoring";

export default function InstructionBiodata({ onStartTest }) {
  const [biodata, setBiodata] = useState({
    fullName: "",
    age: "",
    gender: "Perempuan",
    division: "",
    whatsapp: "",
    email: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBiodata((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !biodata.fullName.trim() ||
      !biodata.age ||
      !biodata.division.trim() ||
      !biodata.whatsapp.trim()
    ) {
      setError("Mohon lengkapi seluruh kolom biodata yang bertanda wajib (*).");
      return;
    }
    onStartTest(biodata);
  };

  return (
    <div className="container page-section">
      <div className="hero-banner">
        <span className="hero-pill">
          Pemetaan Kebiasaan Kerja &amp; Kesiapan Kerja • 10 Skala + 5 Esai
        </span>
        <h2>Asesmen Perilaku Kerja dan Kesiapan Kerja</h2>
        <p>
          Instrumen pemetaan kebiasaan kerja sehari-hari, pengelolaan tugas,
          komunikasi, dan penyelesaian masalah di{" "}
          <strong>PT Gapai Cita Rahardjo</strong> sebagai bahan diskusi
          pengembangan individu dan sistem kerja.
        </p>
      </div>

      <div className="grid-two-col">
        <div className="card instruction-card">
          <div className="card-header">
            <span className="step-badge">Script &amp; Panduan</span>
            <h3>Petunjuk Pengisian Biodata &amp; Asesmen</h3>
          </div>

          <ol className="instruction-list">
            <li>
              <strong>Tujuan &amp; Sifat Asesmen:</strong> Kegiatan ini bukan
              ujian dengan jawaban benar atau salah dan{" "}
              <strong>bukan alat diagnosis kesehatan mental</strong>. Hasilnya
              digunakan untuk memahami pola kerja dan kebutuhan pengembangan.
            </li>
            <li>
              <strong>Bagian A — 10 Pertanyaan Skala (1–5):</strong> Pilih satu
              angka berdasarkan frekuensi perilaku Anda selama{" "}
              <strong>4 minggu terakhir</strong> (1 = Tidak Pernah, 2 = Jarang,
              3 = Kadang-kadang, 4 = Sering, 5 = Selalu/Hampir Selalu).
            </li>
            <li>
              <strong>Bagian B — 5 Pertanyaan Esai:</strong> Tuliskan jawaban
              singkat dan jelas dengan bahasa Anda sendiri (situasi nyata,
              langkah yang diambil, alasan, dan tindak lanjutnya). Anda tidak
              perlu membagikan pengalaman pribadi yang sensitif.
            </li>
            <li>
              <strong>Durasi Pengerjaan ({formatTime(TEST_DURATION_SECONDS)} Menit):</strong>{" "}
              Waktu berjalan sejak tombol <em>Mulai Asesmen Sekarang</em>{" "}
              ditekan dan akan tersimpan otomatis ketika waktu habis.
            </li>
            <li>
              <strong>Kerahasiaan Data:</strong> Jawaban dan hasil tinjauan
              hanya diakses oleh <strong>Tim HRD / Admin</strong> untuk bahan
              evaluasi serta perbaikan dukungan kerja.
            </li>
          </ol>

          <div className="info-callout">
            <strong>Catatan:</strong> Bacalah setiap pernyataan dan studi kasus
            dengan saksama sebelum memilih skala atau menuliskan uraian jawaban.
          </div>
        </div>

        <div className="card form-card">
          <div className="card-header">
            <span className="step-badge">Langkah 1</span>
            <h3>Formulir Biodata Peserta</h3>
          </div>

          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="biodata-form">
            <div className="form-group">
              <label htmlFor="fullName">Nama Lengkap *</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Contoh: Syifa Ayu"
                value={biodata.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="age">Usia (Tahun) *</label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="17"
                  max="65"
                  placeholder="Contoh: 23"
                  value={biodata.age}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="gender">Jenis Kelamin *</label>
                <select
                  id="gender"
                  name="gender"
                  value={biodata.gender}
                  onChange={handleChange}
                >
                  <option value="Perempuan">Perempuan</option>
                  <option value="Laki-laki">Laki-laki</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="division">Divisi / Posisi / Status *</label>
              <input
                id="division"
                name="division"
                type="text"
                placeholder="Contoh: Web Dev & IT Creative / Operasional / Magang"
                value={biodata.division}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="whatsapp">Nomor WhatsApp *</label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  placeholder="0812xxxxxxxx"
                  value={biodata.whatsapp}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email (Opsional)</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={biodata.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              Mulai Asesmen Sekarang (Durasi {formatTime(TEST_DURATION_SECONDS)}) →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}