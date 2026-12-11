import React, { useState } from "react";
import { ADMIN_CREDENTIALS } from "../data/testData";

export default function AdminLogin({ onLoginSuccess, onCancel }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      username.trim() === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      onLoginSuccess();
    } else {
      setError("Username atau password Admin tidak valid.");
    }
  };

  return (
    <div className="container page-section centered-page">
      <div className="card login-card">
        <div className="card-header">
          <span className="step-badge">Akses Terbatas</span>
          <h3>Login Admin HRD</h3>
          <p className="muted-text">
            Masuk untuk melihat skor peserta, parameter hasil, dan detail jawaban.
          </p>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleLogin} className="biodata-form">
          <div className="form-group">
            <label htmlFor="admin-user">Email / Username Admin</label>
            <input
              id="admin-user"
              type="text"
              placeholder="admin@gapai.id"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-pass">Password</label>
            <input
              id="admin-pass"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* <div className="login-hint">
            Kredensial Default: <code>admin@gapai.id</code> / <code>gapai2026</code>
          </div> */}
                    
          <div className="btn-group-row">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              Masuk ke Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}