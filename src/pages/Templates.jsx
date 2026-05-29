import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCV } from "../context/CVContext";
import "./Templates.css";

import creativeImg     from "../assets/creative-preview.png";
import professionalImg from "../assets/professional-preview.png";
import classicImg      from "../assets/classic-preview.png";
import modernImg       from "../assets/modern-preview.png";

const TEMPLATES = [
  {
    key: "modern",
    name: "Modern",
    accent: "#3b82f6",
    img: modernImg,
    desc: "Clean label-based layout with serif name. Perfect for engineers and developers.",
    tags: ["Minimal", "ATS-Friendly", "No Photo"],
  },
  {
    key: "professional",
    name: "Professional",
    accent: "#1a7a5e",
    img: professionalImg,
    desc: "Two-column gray header design. Ideal for corporate and business roles.",
    tags: ["Two-Column", "ATS-Friendly", "No Photo"],
  },
  {
    key: "classic",
    name: "Classic",
    accent: "#475569",
    img: classicImg,
    desc: "Timeless white layout with elegant Garamond typography. Great for all industries.",
    tags: ["Elegant", "ATS-Friendly", "No Photo"],
  },
  {
    key: "creative",
    name: "Creative",
    accent: "#8b5cf6",
    img: creativeImg,
    desc: "Dark navy sidebar with circular photo. Stands out for creative and design roles.",
    tags: ["Sidebar", "With Photo", "Bold"],
  },
];

export default function Templates() {
  const navigate = useNavigate();
  const { setSelectedTemplate } = useCV();
  const [preview, setPreview] = useState(null);

  const handleUse = (key) => {
    setSelectedTemplate(key);
    navigate("/cv-builder");
  };

  return (
    <div className="tpl-page">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          <span className="logo-mark">C</span>
          <span className="logo-text">CVBuilder <sup className="logo-ai">AI</sup></span>
        </div>
        <div className="nav-links">
          <a onClick={() => navigate("/")}>Home</a>
          <a className="nl-active">Templates</a>
          <a>Resume Review</a>
        </div>
        <div className="nav-actions">
          <button className="btn-ghost">Login</button>
          <button className="btn-signup" onClick={() => navigate("/cv-builder")}>Signup</button>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div className="tpl-page-body">
        <div className="tpl-page-header">
          <h1 className="tpl-page-title">Resume Templates</h1>
          <p className="tpl-page-sub">Choose a template that fits your style. All templates are ATS-friendly and fully customizable.</p>
        </div>

        <div className="tpl-cards-grid">
          {TEMPLATES.map((t) => (
            <div className="tpl-big-card" key={t.key}>
              {/* Image Preview */}
              <div
                className="tpl-big-preview"
                style={{ borderTop: `4px solid ${t.accent}` }}
                onClick={() => setPreview(t)}
              >
                <img src={t.img} alt={t.name} className="tpl-big-img" />
                <div className="tpl-overlay">
                  <span className="tpl-overlay-text">Preview</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="tpl-big-footer">
                <div className="tpl-big-info">
                  <span className="tpl-big-name" style={{ color: t.accent }}>{t.name}</span>
                  <p className="tpl-big-desc">{t.desc}</p>
                  <div className="tpl-tags">
                    {t.tags.map((tag, i) => (
                      <span className="tpl-tag" key={i} style={{ borderColor: t.accent + "55", color: t.accent }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  className="tpl-use-btn"
                  style={{ background: t.accent }}
                  onClick={() => handleUse(t.key)}
                >
                  Use Template →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULL PREVIEW MODAL */}
      {preview && (
        <div className="modal-overlay" onClick={() => setPreview(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setPreview(null)}>✕</button>
            <img src={preview.img} alt={preview.name} className="modal-img" />
            <div className="modal-footer">
              <span className="modal-name" style={{ color: preview.accent }}>{preview.name}</span>
              <button
                className="tpl-use-btn"
                style={{ background: preview.accent }}
                onClick={() => handleUse(preview.key)}
              >
                Use This Template →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
