// pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import "./Auth.css";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5261/api";
const API = `${API_BASE}/auth`;

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from     = location.state?.from || "/";

  const [form,    setForm]    = useState({ email: "", password: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }

    setLoading(true);
    try {
      const res  = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message || "Login failed."); return; }

      localStorage.setItem("cv_user", JSON.stringify({ userId: data.userId, username: data.username, email: data.email }));
      localStorage.setItem("cv_token", data.token);
      navigate(from, { replace: true });
    } catch {
      setError("Could not connect to server. Make sure the API is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand" onClick={() => navigate("/")}>
          <span className="auth-brand-mark">C</span>
          <span className="auth-brand-text">CVBuilder</span>
        </div>
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-sub">Sign in to your account</p>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="email@example.com" value={form.email} onChange={handleChange} autoComplete="email" />
          </div>
          <div className="auth-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} autoComplete="current-password" />
          </div>
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
        <p className="auth-switch">Don't have an account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  );
}