import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import InstructionBiodata from "./components/InstructionBiodata";
import QuizPage from "./components/QuizPage";
import ThankYouPage from "./components/ThankYouPage";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";

const STORAGE_KEY = "gapai_perilaku_kesiapan_kerja_v1";

export default function App() {
  const [view, setView] = useState("home");
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [currentBiodata, setCurrentBiodata] = useState(null);
  const [lastSubmission, setLastSubmission] = useState(null);

  const [submissions, setSubmissions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
  }, [submissions]);

  const handleStartTest = (biodata) => {
    setCurrentBiodata(biodata);
    setView("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFinishTest = (
    { scaleAnswers, essayAnswers },
    durationUsed,
    autoSubmitted
  ) => {
    const newRecord = {
      id: Date.now(),
      biodata: currentBiodata,
      scaleAnswers,
      essayAnswers,
      essayGrades: {},
      durationUsed,
      autoSubmitted,
      submittedAt: new Date().toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    setSubmissions((prev) => [newRecord, ...prev]);
    setLastSubmission(newRecord);
    setView("thankyou");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveEssayEvaluation = (submissionId, essayGrades) => {
    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === submissionId ? { ...item, essayGrades } : item
      )
    );
  };

  const handleGoAdmin = () => {
    if (isAdminLoggedIn) {
      setView("admin-dashboard");
    } else {
      setView("admin-login");
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setView("admin-dashboard");
  };

  const handleLogoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setView("home");
  };

  return (
    <div className="app-shell">
      <Navbar
        currentView={view}
        isAdminLoggedIn={isAdminLoggedIn}
        onGoHome={() => setView("home")}
        onGoAdmin={handleGoAdmin}
        onLogoutAdmin={handleLogoutAdmin}
      />

      <main className="main-content">
        {view === "home" && (
          <InstructionBiodata onStartTest={handleStartTest} />
        )}

        {view === "quiz" && currentBiodata && (
          <QuizPage
            biodata={currentBiodata}
            onFinishTest={handleFinishTest}
          />
        )}

        {view === "thankyou" && (
          <ThankYouPage
            lastSubmission={lastSubmission}
            onBackHome={() => setView("home")}
          />
        )}

        {view === "admin-login" && (
          <AdminLogin
            onLoginSuccess={handleAdminLoginSuccess}
            onCancel={() => setView("home")}
          />
        )}

        {view === "admin-dashboard" && isAdminLoggedIn && (
          <AdminDashboard
            submissions={submissions}
            onSaveEssayEvaluation={handleSaveEssayEvaluation}
            onClearAll={() => setSubmissions([])}
          />
        )}
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} PT Gapai Cita Rahardjo • Gapai Mentorship.
          All rights reserved.
        </div>
      </footer>
    </div>
  );
}