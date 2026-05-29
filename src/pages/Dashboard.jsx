// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCV } from "../context/CVContext";
import { getAllCVs, deleteCV, getUser } from "../services/cvService";
import Layout from "../components/Layout";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate  = useNavigate();
  const { loadCV, resetCV } = useCV();

  const [cvList,   setCvList]   = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const [deleting, setDeleting] = useState(null);

  const user = getUser();

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    fetchCVs();
  }, []);

  const fetchCVs = async () => {
    setLoading(true); setError("");
    try {
      const data = await getAllCVs();
      setCvList(data);
    } catch (err) {
      setError("Could not load your CVs. Make sure the API is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cv) => { loadCV(cv); navigate("/cv-builder"); };
  const handleNew  = () => { resetCV(); navigate("/cv-builder"); };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this CV?")) return;
    setDeleting(id);
    try {
      await deleteCV(id);
      setCvList(prev => prev.filter(cv => cv.id !== id));
    } catch { setError("Could not delete CV."); }
    finally { setDeleting(null); }
  };

  const templateColor = (t) => ({
    professional: "#1a7a5e", modern: "#3b82f6",
    classic: "#475569", creative: "#8b5cf6",
  }[t] || "#64748b");

  const formatDate = (d) => d ? new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "";

  return (
    <Layout>
      <div className="dash-page">
        {/* Header */}
        <div className="dash-header">
          <div>
            <h1 className="dash-title">My CVs</h1>
            <p className="dash-sub">Manage and edit your saved resumes</p>
          </div>
          <button className="dash-new-btn" onClick={handleNew}>+ Create New CV</button>
        </div>

        {error && <div className="dash-error">{error}</div>}

        {loading && (
          <div className="dash-loading">
            <div className="dash-spinner" />
            <p>Loading your CVs…</p>
          </div>
        )}

        {!loading && !error && cvList.length === 0 && (
          <div className="dash-empty">
            <span className="dash-empty-icon">📄</span>
            <h3>No CVs yet</h3>
            <p>Create your first CV to get started</p>
            <button className="dash-new-btn" onClick={handleNew}>+ Create New CV</button>
          </div>
        )}

        {!loading && cvList.length > 0 && (
          <div className="dash-grid">
            {cvList.map((cv) => (
              <div className="dash-card" key={cv.id}>
                <div className="dash-card-badge" style={{ background: templateColor(cv.templateName) }}>
                  {cv.templateName || "professional"}
                </div>
                <div className="dash-card-body">
                  <h3 className="dash-card-name">
                    {cv.cvData.personalInfo.firstName} {cv.cvData.personalInfo.lastName}
                  </h3>
                  <p className="dash-card-title">{cv.cvData.personalInfo.email}</p>
                  <p className="dash-card-date">Saved: {formatDate(cv.createdAt)}</p>
                  <div className="dash-card-stats">
                    <span>💼 {cv.cvData.experience.filter(e => e.jobTitle).length} exp</span>
                    <span>🎓 {cv.cvData.education.filter(e => e.degree).length} edu</span>
                    <span>⚡ {cv.cvData.skills.filter(Boolean).length} skills</span>
                  </div>
                </div>
                <div className="dash-card-actions">
                  <button className="dash-edit-btn" onClick={() => handleEdit(cv)}>✏ Edit</button>
                  <button className="dash-delete-btn" onClick={() => handleDelete(cv.id)} disabled={deleting === cv.id}>
                    {deleting === cv.id ? "…" : "🗑 Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}