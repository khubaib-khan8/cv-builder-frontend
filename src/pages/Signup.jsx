// pages/Signup.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5261/api";
const API = `${API_BASE}/auth`;

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.username || !form.email || !form.password || !form.confirmPassword) { setError("Please fill in all fields."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirmPassword) { setError("Passwords do not match."); return; }

    setLoading(true);
    try {
      const res  = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message || "Registration failed."); return; }

      localStorage.setItem("cv_user", JSON.stringify({ userId: data.userId, username: data.username, email: data.email }));
      localStorage.setItem("cv_token", data.token);
      navigate("/cv-builder");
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
        <h1 className="auth-title">Create account</h1>
        <p className="auth-sub">Start building your perfect CV</p>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-group"><label>Username</label><input type="text" name="username" placeholder="e.g. john_doe" value={form.username} onChange={handleChange} /></div>
          <div className="auth-group"><label>Email</label><input type="email" name="email" placeholder="email@example.com" value={form.email} onChange={handleChange} /></div>
          <div className="auth-group"><label>Password</label><input type="password" name="password" placeholder="Minimum 6 characters" value={form.password} onChange={handleChange} /></div>
          <div className="auth-group"><label>Confirm Password</label><input type="password" name="confirmPassword" placeholder="Repeat your password" value={form.confirmPassword} onChange={handleChange} /></div>
          <button type="submit" className="auth-btn" disabled={loading}>{loading ? "Creating account…" : "Create Account"}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}