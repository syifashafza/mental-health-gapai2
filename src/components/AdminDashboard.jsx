import React, { useState, useEffect } from "react";
import {
  SCALE_QUESTIONS,
  ESSAY_QUESTIONS,
  SCALE_OPTIONS,
  SCALE_CATEGORIES,
  ESSAY_RUBRIC,
} from "../data/testData";
import {
  evaluateScaleResult,
  evaluateEssayResult,
  formatTime,
} from "../utils/scoring";

export default function AdminDashboard({
  submissions,
  onSaveEssayEvaluation,
  onClearAll,
}) {
  const [activeTab, setActiveTab] = useState("results");
  const [selectedId, setSelectedId] = useState(null);
  const [draftGrades, setDraftGrades] = useState({});
  const [saveMessage, setSaveMessage] = useState("");
  const [toast, setToast] = useState(null);

  const selectedRecord =
    submissions.find((item) => item.id === selectedId) || null;

  // Muat data penilaian hanya saat peserta yang dipilih berubah
  useEffect(() => {
    const found = submissions.find((item) => item.id === selectedId);
    if (found) {
      setDraftGrades(found.essayGrades || {});
      setSaveMessage("");
    }
  }, [selectedId]);

  // Hilangkan toast notifikasi otomatis setelah 3,5 detik
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast(null);
    }, 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const totalParticipants = submissions.length;

  const avgScaleAll =
    totalParticipants > 0
      ? (
          submissions.reduce(
            (acc, item) =>
              acc + evaluateScaleResult(item.scaleAnswers).averageNum,
            0
          ) / totalParticipants
        )
          .toFixed(2)
          .replace(".", ",")
      : "0,00";

  const gradedParticipantsCount = submissions.filter(
    (s) => evaluateEssayResult(s.essayGrades).isComplete
  ).length;

  const getScaleLabel = (val) => {
    if (typeof val !== "number") return "Tidak Dijawab";
    const found = SCALE_OPTIONS.find((o) => o.value === val);
    return found ? `${val} — ${found.label}` : `${val}`;
  };

  const handleGradeChange = (questionId, field, value) => {
    setDraftGrades((prev) => ({
      ...prev,
      [questionId]: {
        ...(prev[questionId] || { score: "", note: "" }),
        [field]:
          field === "score" ? (value === "" ? "" : Number(value)) : value,
      },
    }));
    if (saveMessage) setSaveMessage("");
  };

  const handleSaveGrades = () => {
    if (!selectedRecord) return;
    onSaveEssayEvaluation(selectedRecord.id, draftGrades);

    const msg = `Penilaian & catatan esai untuk ${selectedRecord.biodata.fullName} berhasil disimpan.`;
    setSaveMessage(msg);
    setToast({
      title: "Berhasil Disimpan",
      message: msg,
    });
  };

  const handleExportCSV = () => {
    if (submissions.length === 0) return;

    const headers = [
      "Nama Lengkap",
      "Usia",
      "Jenis Kelamin",
      "Divisi/Posisi",
      "WhatsApp",
      "Waktu Submit",
      "Durasi",
      "Total Skala (Max 50)",
      "Rata-rata Skala (1-5)",
      "Kategori Frekuensi Skala",
      "Total Esai (5-25)",
      "Rata-rata Esai (1-5)",
      "Status Penilaian Esai",
    ];

    const rows = submissions.map((s) => {
      const scaleEval = evaluateScaleResult(s.scaleAnswers);
      const essayEval = evaluateEssayResult(s.essayGrades);
      return [
        `"${s.biodata.fullName}"`,
        s.biodata.age,
        s.biodata.gender,
        `"${s.biodata.division}"`,
        `"${s.biodata.whatsapp}"`,
        `"${s.submittedAt}"`,
        formatTime(s.durationUsed),
        scaleEval.totalScore,
        `"${scaleEval.averageFormatted}"`,
        `"${scaleEval.category}"`,
        essayEval.gradedCount > 0 ? essayEval.totalScore : "-",
        essayEval.gradedCount > 0 ? `"${essayEval.averageFormatted}"` : "-",
        essayEval.isComplete
          ? "Selesai Dinilai"
          : `Dinilai ${essayEval.gradedCount}/5`,
      ];
    });

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Hasil_Asesmen_Perilaku_Kerja_GAPAI.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container page-section">
      {/* NOTIFIKASI TOAST MELAYANG */}
      {toast && (
        <div className="toast-notification" role="status" aria-live="polite">
          <div className="toast-icon">✓</div>
          <div className="toast-body">
            <strong>{toast.title}</strong>
            <p>{toast.message}</p>
          </div>
          <button
            type="button"
            className="toast-close"
            onClick={() => setToast(null)}
            aria-label="Tutup pemberitahuan"
          >
            ✕
          </button>
        </div>
      )}

      <div className="admin-header-bar">
        <div>
          <span className="step-badge">Panel Admin HRD</span>
          <h2>Rekapitulasi Asesmen Perilaku &amp; Kesiapan Kerja</h2>
          <p className="muted-text">
            PT Gapai Cita Rahardjo • Pembacaan berdampingan Bagian A (10 Skala)
            &amp; Bagian B (5 Esai)
          </p>
        </div>

        <div className="admin-top-actions">
          <button
            className="btn btn-secondary"
            onClick={handleExportCSV}
            disabled={submissions.length === 0}
          >
            Export CSV
          </button>
          {submissions.length > 0 && (
            <button
              className="btn btn-outline-danger"
              onClick={() => {
                if (window.confirm("Hapus semua data riwayat asesmen?")) {
                  onClearAll();
                  setSelectedId(null);
                }
              }}
            >
              Reset Data
            </button>
          )}
        </div>
      </div>

      {/* Ringkasan Statistik */}
      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-label">Total Responden</span>
          <strong className="stat-value">{totalParticipants} Orang</strong>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Rata-rata Skala Perilaku (1–5)</span>
          <strong className="stat-value">{avgScaleAll} / 5,00</strong>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Esai Selesai Dinilai HRD</span>
          <strong className="stat-value">
            {gradedParticipantsCount} / {totalParticipants} Peserta
          </strong>
        </div>
      </div>

      {/* Tab Navigasi */}
      <div className="tab-bar">
        <button
          className={`tab-btn ${activeTab === "results" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("results")}
        >
          Daftar Hasil Peserta ({totalParticipants})
        </button>
        <button
          className={`tab-btn ${activeTab === "parameters" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("parameters")}
        >
          Pengolahan Skor, Rubrik Esai &amp; Panduan HRD
        </button>
      </div>

      {/* TAB 1: DAFTAR HASIL PESERTA */}
      {activeTab === "results" && (
        <div className="card table-card">
          {submissions.length === 0 ? (
            <div className="empty-state">
              <p>Belum ada data responden yang menyelesaikan asesmen.</p>
              <small>
                Silakan lakukan pengisian dari halaman Beranda untuk melihat
                hasil skala dan menilai jawaban esai di sini.
              </small>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Biodata Peserta</th>
                    <th>Divisi / Posisi</th>
                    <th>Rata-rata Skala (A)</th>
                    <th>Kategori Deskriptif Skala</th>
                    <th>Skor Esai (B)</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((item, idx) => {
                    const scaleEval = evaluateScaleResult(item.scaleAnswers);
                    const essayEval = evaluateEssayResult(item.essayGrades);

                    return (
                      <tr key={item.id}>
                        <td>{idx + 1}</td>
                        <td>
                          <strong>{item.biodata.fullName}</strong>
                          <div className="table-sub">
                            {item.biodata.gender}, {item.biodata.age} th •{" "}
                            {item.biodata.whatsapp}
                          </div>
                          <div className="table-sub">
                            {item.submittedAt} ({formatTime(item.durationUsed)})
                          </div>
                        </td>
                        <td>{item.biodata.division}</td>
                        <td>
                          <strong className="score-highlight">
                            {scaleEval.averageFormatted}
                          </strong>{" "}
                          / 5,00
                          <div className="table-sub">
                            Total: {scaleEval.totalScore}/{scaleEval.maxScore}
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${scaleEval.badgeClass}`}>
                            {scaleEval.category}
                          </span>
                        </td>
                        <td>
                          {essayEval.gradedCount === 0 ? (
                            <span className="badge badge-mild">
                              Belum Dinilai (0/5)
                            </span>
                          ) : (
                            <div>
                              <strong className="score-highlight">
                                {essayEval.totalScore} / {essayEval.maxScore}
                              </strong>{" "}
                              <span className="table-sub">
                                (Rata-rata: {essayEval.averageFormatted})
                              </span>
                              <div className="table-sub">
                                Dinilai: {essayEval.gradedCount}/5 butir
                              </div>
                            </div>
                          )}
                        </td>
                        <td>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => setSelectedId(item.id)}
                          >
                            Tinjau &amp; Nilai Esai
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PENGOLAHAN SKOR & RUBRIK ESAI */}
      {activeTab === "parameters" && (
        <div className="parameters-section">
          <div className="card">
            <h3>A. Pengolahan Skor Skala 1–5 (Rentang Deskriptif Sementara)</h3>
            <p className="muted-text" style={{ marginBottom: "1rem" }}>
              Dihitung dari rata-rata 10 butir skala (total skor dibagi 10).
              Rentang berikut merupakan kategori deskriptif sementara untuk
              bahan diskusi pengembangan, bukan norma psikologis klinis.
            </p>
            <div className="param-grid">
              {SCALE_CATEGORIES.map((cat) => (
                <div key={cat.range} className="param-box">
                  <div className="param-box-head">
                    <span className={`badge ${cat.badgeClass}`}>{cat.level}</span>
                    <strong>Skor: {cat.range}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginTop: "1.5rem" }}>
            <h3>B. Rubrik Penilaian Jawaban Esai (Skor 1–5 Per Soal)</h3>
            <p className="muted-text" style={{ marginBottom: "1rem" }}>
              Total skor esai berada pada rentang 5–25 (rata-rata = total dibagi
              5). Nilai didasarkan pada bukti dalam jawaban, bukan kesamaan kata
              kunci.
            </p>
            <div className="rubric-list">
              {ESSAY_RUBRIC.map((r) => (
                <div key={r.score} className="param-box">
                  <div className="param-box-head">
                    <strong>{r.label}</strong>
                    <span className="question-tag">{r.summary}</span>
                  </div>
                  <p style={{ marginBottom: 0 }}>{r.traits}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginTop: "1.5rem" }}>
            <h3>C. Catatan Penggunaan yang Bertanggung Jawab</h3>
            <ul className="ref-list">
              <li>
                Baca hasil skala dan esai secara berdampingan. Perbedaan antara
                jawaban skala dan esai menjadi bahan klarifikasi dalam
                percakapan, bukan otomatis dianggap ketidakkonsistenan.
              </li>
              <li>
                Jangan menggunakan skor sebagai diagnosis klinis, label
                kepribadian, atau satu-satunya dasar keputusan rekrutmen,
                promosi, sanksi, maupun pemutusan hubungan kerja.
              </li>
              <li>
                Pertimbangkan faktor organisasi: beban kerja, kejelasan peran,
                kecukupan pelatihan, sumber daya, kepemimpinan, dan komunikasi
                lintas divisi.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* MODAL DETAIL & PENILAIAN ESAI PESERTA */}
      {selectedRecord && (
        <div className="modal-backdrop" onClick={() => setSelectedId(null)}>
          <div
            className="modal-content modal-wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>Tinjauan Asesmen: {selectedRecord.biodata.fullName}</h3>
                <span className="muted-text">
                  {selectedRecord.biodata.division} • Usia{" "}
                  {selectedRecord.biodata.age} th • WA:{" "}
                  {selectedRecord.biodata.whatsapp}
                </span>
              </div>
              <button
                className="btn btn-ghost"
                onClick={() => setSelectedId(null)}
              >
                ✕ Tutup
              </button>
            </div>

            <div className="modal-body">
              {(() => {
                const scaleEval = evaluateScaleResult(
                  selectedRecord.scaleAnswers
                );
                const essayEval = evaluateEssayResult(draftGrades);

                return (
                  <>
                    {/* RINGKASAN BERDAMPINGAN SKALA & ESAI */}
                    <div className="side-by-side-summary">
                      <div className="eval-summary-box">
                        <span className="step-badge">Bagian A • Skala 1–5</span>
                        <h4 style={{ marginTop: "8px" }}>
                          Rata-rata: {scaleEval.averageFormatted} / 5,00
                        </h4>
                        <p className="muted-text">
                          Total Skor: {scaleEval.totalScore} /{" "}
                          {scaleEval.maxScore}
                        </p>
                        <div style={{ marginTop: "8px" }}>
                          <span className={`badge ${scaleEval.badgeClass}`}>
                            {scaleEval.category}
                          </span>
                        </div>
                      </div>

                      <div className="eval-summary-box">
                        <span className="step-badge">Bagian B • Esai (1–5)</span>
                        <h4 style={{ marginTop: "8px" }}>
                          {essayEval.gradedCount > 0
                            ? `Total: ${essayEval.totalScore} / ${essayEval.maxScore} (Rata-rata: ${essayEval.averageFormatted})`
                            : "Belum Dinilai"}
                        </h4>
                        <p className="muted-text">
                          Progres Penilaian HRD: {essayEval.gradedCount} dari{" "}
                          {essayEval.totalItems} soal esai
                        </p>
                      </div>
                    </div>

                    {/* RINCIAN BAGIAN A: 10 BUTIR SKALA */}
                    <h4>Bagian A — Jawaban 10 Pertanyaan Skala</h4>
                    <div className="answer-detail-list">
                      {SCALE_QUESTIONS.map((q) => {
                        const val = selectedRecord.scaleAnswers?.[q.id];
                        return (
                          <div key={q.id} className="answer-detail-item">
                            <div className="ans-q">
                              <strong>
                                {q.id}. [{q.indicator}]
                              </strong>{" "}
                              {q.question}
                            </div>
                            <div className="ans-val">
                              Skor: <strong>{getScaleLabel(val)}</strong>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* RINCIAN & PENILAIAN BAGIAN B: 5 ESAI */}
                    <h4 style={{ marginTop: "1.75rem" }}>
                      Bagian B — Jawaban &amp; Penilaian Rubrik 5 Pertanyaan Esai
                    </h4>
                    <div className="answer-detail-list">
                      {ESSAY_QUESTIONS.map((q) => {
                        const userText =
                          selectedRecord.essayAnswers?.[q.id] || "";
                        const currentGrade = draftGrades[q.id] || {
                          score: "",
                          note: "",
                        };

                        return (
                          <div key={q.id} className="essay-review-card">
                            <div className="ans-q">
                              <strong>
                                {q.id}. [{q.competency}]
                              </strong>{" "}
                              {q.question}
                            </div>

                            <div className="participant-essay-box">
                              <span className="essay-box-label">
                                Jawaban Responden:
                              </span>
                              <p>
                                {userText.trim()
                                  ? userText
                                  : "(Tidak ada jawaban / waktu habis)"}
                              </p>
                            </div>

                            <div className="hrd-guide-box">
                              <div>
                                <strong>Fokus Penilaian:</strong> {q.focus}
                              </div>
                              <div style={{ marginTop: "4px" }}>
                                <strong>Panduan Indikator:</strong> {q.guide}
                              </div>
                            </div>

                            <div className="grading-controls">
                              <div className="form-group">
                                <label>Skor Rubrik (1–5)</label>
                                <select
                                  value={currentGrade.score}
                                  onChange={(e) =>
                                    handleGradeChange(
                                      q.id,
                                      "score",
                                      e.target.value
                                    )
                                  }
                                >
                                  <option value="">-- Pilih Skor --</option>
                                  {ESSAY_RUBRIC.map((r) => (
                                    <option key={r.score} value={r.score}>
                                      {r.label}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div className="form-group" style={{ flex: 1 }}>
                                <label>Alasan Pemberian Skor / Catatan HRD</label>
                                <input
                                  type="text"
                                  placeholder="Catat bukti perilaku atau hal yang perlu diklarifikasi..."
                                  value={currentGrade.note || ""}
                                  onChange={(e) =>
                                    handleGradeChange(
                                      q.id,
                                      "note",
                                      e.target.value
                                    )
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {saveMessage && (
                      <div
                        className="info-callout"
                        style={{ marginTop: "16px" }}
                        role="status"
                      >
                        <strong>✓ {saveMessage}</strong>
                      </div>
                    )}

                    <div
                      className="btn-group-row"
                      style={{ marginTop: "18px" }}
                    >
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleSaveGrades}
                      >
                        Simpan Penilaian &amp; Catatan Esai
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
