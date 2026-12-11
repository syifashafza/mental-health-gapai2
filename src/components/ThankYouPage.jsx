import React from "react";
import { SCALE_QUESTIONS, ESSAY_QUESTIONS } from "../data/testData";
import { formatTime } from "../utils/scoring";

export default function ThankYouPage({ lastSubmission, onBackHome }) {
  const isAutoSubmitted = Boolean(lastSubmission?.autoSubmitted);
  const scaleAnsweredCount = Object.keys(
    lastSubmission?.scaleAnswers || {}
  ).length;
  const essayAnsweredCount = Object.values(
    lastSubmission?.essayAnswers || {}
  ).filter((val) => (val || "").trim().length > 0).length;

  return (
    <div className="container page-section centered-page">
      <div className="card thankyou-card">
        {isAutoSubmitted && (
          <div className="timeout-banner" role="alert">
            <strong>⏰ Waktu Pengerjaan Telah Habis</strong>
            <p>
              Batas waktu asesmen telah berakhir. Sistem otomatis menyimpan{" "}
              <strong>
                {scaleAnsweredCount}/{SCALE_QUESTIONS.length} soal skala
              </strong>{" "}
              dan{" "}
              <strong>
                {essayAnsweredCount}/{ESSAY_QUESTIONS.length} soal esai
              </strong>{" "}
              yang telah Anda isi.
            </p>
          </div>
        )}

        <div className="success-icon">✓</div>
        <h2>Terima Kasih, {lastSubmission?.biodata?.fullName || "Peserta"}!</h2>
        <p className="thankyou-lead">
          Jawaban <strong>Asesmen Perilaku Kerja dan Kesiapan Kerja</strong>{" "}
          Anda telah berhasil direkam ke dalam sistem.
        </p>

        <div className="receipt-box">
          <div className="receipt-row">
            <span>Divisi / Posisi</span>
            <strong>{lastSubmission?.biodata?.division}</strong>
          </div>
          <div className="receipt-row">
            <span>Bagian A (Skala 1–5)</span>
            <strong>
              {scaleAnsweredCount} / {SCALE_QUESTIONS.length} Terjawab
            </strong>
          </div>
          <div className="receipt-row">
            <span>Bagian B (Esai)</span>
            <strong>
              {essayAnsweredCount} / {ESSAY_QUESTIONS.length} Terjawab
            </strong>
          </div>
          <div className="receipt-row">
            <span>Waktu Pengerjaan</span>
            <strong>{formatTime(lastSubmission?.durationUsed || 0)} menit</strong>
          </div>
          <div className="receipt-row">
            <span>Status Pengiriman</span>
            <strong>
              {isAutoSubmitted
                ? "Terkirim Otomatis (Waktu Habis)"
                : "Terkirim Lengkap"}
            </strong>
          </div>
        </div>

        <div className="confidential-note">
          <strong>Catatan Penutup:</strong> Jawaban akan ditinjau oleh Tim HRD{" "}
          <strong>PT Gapai Cita Rahardjo</strong> sebagai salah satu bahan
          memahami pola kerja, kebutuhan pengembangan individu, serta faktor
          sistem kerja yang perlu diperbaiki.
        </div>

        <button className="btn btn-primary" onClick={onBackHome}>
          Kembali ke Halaman Utama
        </button>
      </div>
    </div>
  );
}