import React, { useState, useEffect, useRef } from "react";
import {
  SCALE_QUESTIONS,
  ESSAY_QUESTIONS,
  SCALE_OPTIONS,
  TEST_DURATION_SECONDS,
} from "../data/testData";
import { formatTime } from "../utils/scoring";

export default function QuizPage({ biodata, onFinishTest }) {
  const [scaleAnswers, setScaleAnswers] = useState({});
  const [essayAnswers, setEssayAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_SECONDS);
  const [showMissingAlert, setShowMissingAlert] = useState(false);

  const scaleRef = useRef(scaleAnswers);
  const essayRef = useRef(essayAnswers);
  const submittedRef = useRef(false);

  useEffect(() => {
    scaleRef.current = scaleAnswers;
  }, [scaleAnswers]);

  useEffect(() => {
    essayRef.current = essayAnswers;
  }, [essayAnswers]);

  // Countdown Timer (Auto-submit saat waktu habis)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!submittedRef.current) {
            submittedRef.current = true;
            onFinishTest(
              {
                scaleAnswers: scaleRef.current,
                essayAnswers: essayRef.current,
              },
              TEST_DURATION_SECONDS,
              true
            );
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onFinishTest]);

  const missingScale = SCALE_QUESTIONS.filter(
    (q) => typeof scaleAnswers[q.id] !== "number"
  );
  const missingEssay = ESSAY_QUESTIONS.filter(
    (q) => !(essayAnswers[q.id] || "").trim()
  );

  const totalItems = SCALE_QUESTIONS.length + ESSAY_QUESTIONS.length; // 15
  const totalMissing = missingScale.length + missingEssay.length;
  const answeredCount = totalItems - totalMissing;
  const progressPercent = Math.round((answeredCount / totalItems) * 100);
  const isTimeCritical = timeLeft <= 60;

  const handleSelectScale = (questionId, value) => {
    setScaleAnswers((prev) => {
      const updated = { ...prev, [questionId]: value };
      const remScale = SCALE_QUESTIONS.filter(
        (q) => typeof updated[q.id] !== "number"
      );
      if (remScale.length === 0 && missingEssay.length === 0) {
        setShowMissingAlert(false);
      }
      return updated;
    });
  };

  const handleChangeEssay = (questionId, text) => {
    setEssayAnswers((prev) => {
      const updated = { ...prev, [questionId]: text };
      const remEssay = ESSAY_QUESTIONS.filter(
        (q) => !(updated[q.id] || "").trim()
      );
      if (missingScale.length === 0 && remEssay.length === 0) {
        setShowMissingAlert(false);
      }
      return updated;
    });
  };

  const handleManualSubmit = () => {
    if (totalMissing > 0) {
      setShowMissingAlert(true);

      const firstMissingId =
        missingScale.length > 0 ? missingScale[0].id : missingEssay[0].id;
      const targetEl = document.getElementById(
        `question-card-${firstMissingId}`
      );
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (!submittedRef.current) {
      submittedRef.current = true;
      const durationUsed = TEST_DURATION_SECONDS - timeLeft;
      onFinishTest(
        { scaleAnswers, essayAnswers },
        durationUsed,
        false
      );
    }
  };

  const missingNumbersList = [
    ...missingScale.map((q) => `No. ${q.id} (Skala)`),
    ...missingEssay.map((q) => `No. ${q.id} (Esai)`),
  ].join(", ");

  return (
    <div className="container page-section">
      {/* Sticky Timer & Progress Bar */}
      <div className="quiz-sticky-bar">
        <div className="quiz-participant-info">
          <span className="participant-name">{biodata.fullName}</span>
          <span className="participant-div">{biodata.division}</span>
        </div>

        <div className="quiz-progress-box">
          <div className="progress-label">
            <span>Progres Pengisian (10 Skala + 5 Esai)</span>
            <strong>
              {answeredCount} / {totalItems} Butir ({progressPercent}%)
            </strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className={`timer-box ${isTimeCritical ? "timer-critical" : ""}`}>
          <span className="timer-label">Sisa Waktu</span>
          <span className="timer-value">{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* BAGIAN A: 10 PERTANYAAN SKALA */}
      <div className="section-divider-card">
        <span className="step-badge">Bagian A • 10 Pertanyaan Skala</span>
        <h3>Frekuensi Perilaku Kerja (4 Minggu Terakhir)</h3>
        <p className="muted-text">
          Pilih satu angka yang paling menggambarkan frekuensi perilaku Anda
          selama 4 minggu terakhir berdasarkan pengalaman nyata.
        </p>
      </div>

      <div className="questions-wrapper">
        {SCALE_QUESTIONS.map((item) => {
          const selectedVal = scaleAnswers[item.id];
          const isAnswered = typeof selectedVal === "number";
          const isMissingHighlighted = showMissingAlert && !isAnswered;

          return (
            <div
              id={`question-card-${item.id}`}
              key={item.id}
              className={`card question-card ${
                isAnswered ? "question-answered" : ""
              } ${isMissingHighlighted ? "question-unanswered" : ""}`}
            >
              <div className="question-top">
                <div className="question-num-group">
                  <span className="question-number">Soal {item.id}</span>
                  {isMissingHighlighted && (
                    <span className="badge-unanswered">Belum Dijawab</span>
                  )}
                </div>
                <span className="question-tag">{item.indicator}</span>
              </div>

              <p className="question-text">{item.question}</p>

              <div className="scale-options-grid">
                {SCALE_OPTIONS.map((opt) => {
                  const isSelected = selectedVal === opt.value;
                  return (
                    <button
                      type="button"
                      key={opt.value}
                      className={`scale-btn ${
                        isSelected ? "option-selected" : ""
                      }`}
                      onClick={() => handleSelectScale(item.id, opt.value)}
                    >
                      <span className="scale-num">{opt.value}</span>
                      <span className="scale-label-text">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* BAGIAN B: 5 PERTANYAAN ESAI */}
      <div className="section-divider-card" style={{ marginTop: "32px" }}>
        <span className="step-badge">Bagian B • 5 Pertanyaan Esai</span>
        <h3>Uraian Studi Kasus &amp; Penyelesaian Masalah</h3>
        <p className="muted-text">
          Jawablah dengan uraian singkat dan jelas. Jika memungkinkan, berikan
          contoh situasi nyata, langkah yang Anda ambil, alasan memilih langkah
          tersebut, dan hasilnya.
        </p>
      </div>

      <div className="questions-wrapper">
        {ESSAY_QUESTIONS.map((item) => {
          const textVal = essayAnswers[item.id] || "";
          const isAnswered = textVal.trim().length > 0;
          const isMissingHighlighted = showMissingAlert && !isAnswered;

          return (
            <div
              id={`question-card-${item.id}`}
              key={item.id}
              className={`card question-card ${
                isAnswered ? "question-answered" : ""
              } ${isMissingHighlighted ? "question-unanswered" : ""}`}
            >
              <div className="question-top">
                <div className="question-num-group">
                  <span className="question-number">Soal {item.id} (Esai)</span>
                  {isMissingHighlighted && (
                    <span className="badge-unanswered">Belum Diisi</span>
                  )}
                </div>
                <span className="question-tag">{item.competency}</span>
              </div>

              <p className="question-text">{item.question}</p>

              <textarea
                className="essay-textarea"
                rows={4}
                placeholder="Tuliskan situasi, langkah yang Anda ambil, alasan, dan hasil atau tindak lanjutnya..."
                value={textVal}
                onChange={(e) => handleChangeEssay(item.id, e.target.value)}
              />
            </div>
          );
        })}
      </div>

      {/* Peringatan & Tombol Submit Akhir */}
      <div className="quiz-footer-submit">
        {showMissingAlert && totalMissing > 0 && (
          <div className="submit-warning-box" role="alert">
            <strong>
              Masih ada {totalMissing} butir pertanyaan yang belum diisi!
            </strong>
            <p>
              Silakan lengkapi jawaban pada: <strong>{missingNumbersList}</strong>{" "}
              sebelum mengirim asesmen.
            </p>
          </div>
        )}

        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={handleManualSubmit}
        >
          Kirim Jawaban Asesmen ({answeredCount}/{totalItems})
        </button>
      </div>
    </div>
  );
}