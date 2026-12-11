import React, { useState } from "react";

export default function Navbar({
  currentView,
  isAdminLoggedIn,
  onGoHome,
  onGoAdmin,
  onLogoutAdmin,
}) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand-box" onClick={onGoHome} role="button" tabIndex={0}>
          {!logoError ? (
            <img
              src="/logo-gapai.png"
              alt="Logo PT Gapai Cita Rahardjo"
              className="brand-logo"
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="brand-logo-fallback">GM</div>
          )}
          <div className="brand-text">
            <h1 className="brand-title">
              Asesmen Perilaku &amp; Kesiapan Kerja
            </h1>
            <span className="brand-subtitle">
              PT Gapai Cita Rahardjo • Gapai Mentorship
            </span>
          </div>
        </div>

        <div className="nav-actions">
          {currentView !== "home" && !isAdminLoggedIn && (
            <button className="btn btn-ghost" onClick={onGoHome}>
              Beranda Asesmen
            </button>
          )}

          {isAdminLoggedIn ? (
            <>
              <button
                className={`btn ${
                  currentView === "admin-dashboard"
                    ? "btn-primary"
                    : "btn-ghost"
                }`}
                onClick={onGoAdmin}
              >
                Dashboard Admin
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={onLogoutAdmin}
              >
                Keluar Admin
              </button>
            </>
          ) : (
            <button className="btn btn-secondary" onClick={onGoAdmin}>
              Login Admin
            </button>
          )}
        </div>
      </div>
    </header>
  );
}