// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useCV } from "../context/CVContext";
import Layout from "../components/Layout";
import "./Home.css";

import creativeImg     from "../assets/creative-preview.png";
import professionalImg from "../assets/professional-preview.png";
import classicImg      from "../assets/classic-preview.png";
import modernImg       from "../assets/modern-preview.png";

const TEMPLATES = [
  { key: "modern",       name: "Modern",       accent: "#3b82f6", img: modernImg       },
  { key: "professional", name: "Professional", accent: "#1a7a5e", img: professionalImg },
  { key: "classic",      name: "Classic",      accent: "#475569", img: classicImg      },
  { key: "creative",     name: "Creative",     accent: "#8b5cf6", img: creativeImg     },
];

export default function Home() {
  const navigate = useNavigate();
  const { setSelectedTemplate } = useCV();

  const handleUseTemplate = (templateKey) => {
    setSelectedTemplate(templateKey);
    navigate("/cv-builder");
  };

  return (
    <Layout>
      <div className="home-inner">
        <div className="center-col">

          <span className="hero-badge">✦ AI-Powered CV Builder</span>

          <h1 className="hero-title">
            Build ATS-Friendly<br />
            <span className="hero-hl">Resumes in Minutes</span>
          </h1>

          <p className="hero-sub">
            Create, customize, review, and download professional resumes with AI assistance.
          </p>

          <div className="hero-btns">
            <button className="btn-create" onClick={() => navigate("/cv-builder")}>
              ✦ Create Resume
            </button>
            <button className="btn-outline" onClick={() => navigate("/resume-review")}>
              ◎ Review My CV
            </button>
          </div>

          {/* Template Cards */}
          <div className="tpl-grid">
            {TEMPLATES.map((t) => (
              <div className="tpl-card" key={t.key} onClick={() => handleUseTemplate(t.key)}>
                <div className="tpl-preview" style={{ borderTop: `3px solid ${t.accent}` }}>
                  <img src={t.img} alt={t.name} className="tpl-img" />
                </div>
                <div className="tpl-footer">
                  <span className="tpl-name">{t.name}</span>
                  <button
                    className="tpl-btn"
                    style={{ borderColor: t.accent, color: t.accent }}
                    onClick={(e) => { e.stopPropagation(); handleUseTemplate(t.key); }}
                  >
                    Use Template
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="tpl-label">RESUME TEMPLATES SHOWCASE</p>
        </div>

        {/* Stats bottom right */}
        <div className="stats-fixed">
          <div className="stat"><strong>Free</strong><span>PDF Export</span></div>
          <div className="stat-sep" />
          <div className="stat"><strong>Live</strong><span>Preview</span></div>
          <div className="stat-sep" />
          <div className="stat"><strong>AI</strong><span>Powered</span></div>
        </div>
      </div>
    </Layout>
  );
}