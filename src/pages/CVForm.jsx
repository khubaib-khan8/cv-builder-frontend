// src/pages/CVForm.jsx
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCV } from "../context/CVContext";
import PersonalInfoForm from "../components/PersonalInfoForm";
import ExperienceForm   from "../components/ExperienceForm";
import EducationForm    from "../components/EducationForm";
import SkillsForm       from "../components/SkillsForm";
import CVPreview        from "./CVPreview";
import Layout           from "../components/Layout";
import { saveCV, updateCV } from "../services/cvService";
import {
  validatePersonalInfo,
  validateExperience, hasExpErrors,
  validateEducation,  hasEduErrors,
  validateSkills,
} from "../validation";
import "./CVForm.css";

const STEPS = [
  { id: 1, label: "Personal Info", icon: "👤" },
  { id: 2, label: "Experience",    icon: "💼" },
  { id: 3, label: "Education",     icon: "🎓" },
  { id: 4, label: "Skills & More", icon: "⚡" },
];

const PHOTO_TEMPLATES = ["creative"];

const TEMPLATES = [
  { key: "professional", label: "Professional" },
  { key: "modern",       label: "Modern"       },
  { key: "classic",      label: "Classic"      },
  { key: "creative",     label: "Creative"     },
];

const CVForm = () => {
  const navigate = useNavigate();
  const { cvData, selectedTemplate, setSelectedTemplate, savedCVId, setSavedCVId } = useCV();
  const previewRef = useRef(null);

  const [currentStep,      setCurrentStep]     = useState(1);
  const [showPreview,      setShowPreview]      = useState(false);
  const [cvGenerated,      setCvGenerated]      = useState(false);
  const [saving,           setSaving]           = useState(false);
  const [saveMsg,          setSaveMsg]          = useState("");

  const [personalErrors,   setPersonalErrors]   = useState({});
  const [experienceErrors, setExperienceErrors] = useState([]);
  const [educationErrors,  setEducationErrors]  = useState([]);
  const [skillsError,      setSkillsError]      = useState(null);

  const showPhoto = PHOTO_TEMPLATES.includes(selectedTemplate);

  const scrollToFirstError = () => {
    setTimeout(() => {
      const el = document.querySelector(".input-err, .validation-banner");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  const validateStep = (step) => {
    switch (step) {
      case 1: {
        const errs = validatePersonalInfo(cvData.personalInfo);
        setPersonalErrors(errs);
        if (Object.keys(errs).length) { scrollToFirstError(); return false; }
        return true;
      }
      case 2: {
        const errs = validateExperience(cvData.experience);
        setExperienceErrors(errs);
        if (hasExpErrors(errs)) { scrollToFirstError(); return false; }
        return true;
      }
      case 3: {
        const errs = validateEducation(cvData.education);
        setEducationErrors(errs);
        if (hasEduErrors(errs)) { scrollToFirstError(); return false; }
        return true;
      }
      case 4: {
        const err = validateSkills(cvData.skills);
        setSkillsError(err);
        if (err) { scrollToFirstError(); return false; }
        return true;
      }
      default: return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) setCurrentStep(currentStep + 1);
  };

  // ── Generate + Auto Save ──────────────────────────────────
  const handleGenerate = async () => {
    if (!validateStep(4)) return;

    const user = localStorage.getItem("cv_user");
    if (!user) {
      // Save current step info and redirect to login
      navigate("/login", { state: { from: "/cv-builder" } });
      return;
    }

    setSaving(true);
    setSaveMsg("");
    try {
      if (savedCVId) {
        await updateCV(savedCVId, cvData, selectedTemplate);
      } else {
        const saved = await saveCV(cvData, selectedTemplate);
        setSavedCVId(saved.id);
      }
      setSaveMsg("✓ CV saved!");
    } catch (err) {
      setSaveMsg("Could not save CV — check API connection.");
    } finally {
      setSaving(false);
      setCvGenerated(true);
    }
  };

  // ── PDF Download ──────────────────────────────────────────
  const handleDownload = async () => {
    const user = localStorage.getItem("cv_user");
    if (!user) {
      navigate("/login", { state: { from: "/cv-builder" } });
      return;
    }

    const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
      import("html2canvas"),
      import("jspdf"),
    ]);

    const element = previewRef.current;
    if (!element) return;

    try {
      const canvas  = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
      const imgData = canvas.toDataURL("image/png");
      const pdf     = new jsPDF("p", "mm", "a4");
      const pdfW    = pdf.internal.pageSize.getWidth();
      const pdfH    = (canvas.height * pdfW) / canvas.width;
      const pageH   = pdf.internal.pageSize.getHeight();
      let heightLeft = pdfH;
      let position   = 0;

      pdf.addImage(imgData, "PNG", 0, position, pdfW, pdfH);
      heightLeft -= pageH;
      while (heightLeft > 0) {
        position -= pageH;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfW, pdfH);
        heightLeft -= pageH;
      }

      const fname = cvData.personalInfo.firstName || "My";
      const lname = cvData.personalInfo.lastName  || "CV";
      pdf.save(`${fname}_${lname}.pdf`);
    } catch (err) {
      alert("PDF generation failed. Please try again.");
    }
  };

  const renderForm = () => {
    switch (currentStep) {
      case 1: return <PersonalInfoForm showPhoto={showPhoto} validationErrors={personalErrors} />;
      case 2: return <ExperienceForm   validationErrors={experienceErrors} />;
      case 3: return <EducationForm    validationErrors={educationErrors}  />;
      case 4: return <SkillsForm       skillsError={skillsError}           />;
      default: return null;
    }
  };

  // ── Generated CV Screen ───────────────────────────────────
  if (cvGenerated) {
    return (
      <Layout>
        <div className="cvform-wrapper">
          <div className="cvform-header">
            <div className="header-left">
              <span className="header-step">
                Your CV is Ready 🎉
                {saveMsg && (
                  <span style={{ marginLeft: "12px", color: saving ? "#f59e0b" : "#22c55e", fontSize: ".8rem" }}>
                    {saveMsg}
                  </span>
                )}
              </span>
            </div>
            <div className="header-right">
              <button className="btn-preview-toggle" style={{ display: "flex" }} onClick={() => navigate("/dashboard")}>
                📁 My CVs
              </button>
              <button className="btn-preview-toggle" style={{ display: "flex" }} onClick={() => setCvGenerated(false)}>
                ← Back to Editor
              </button>
              <button className="btn-download" onClick={handleDownload}>
                ⬇ Download PDF
              </button>
            </div>
          </div>

          <div className="cvform-body" style={{ display: "block", overflowY: "auto", padding: "24px" }}>
            <div ref={previewRef} style={{ maxWidth: "860px", margin: "0 auto", background: "#fff", boxShadow: "0 8px 40px rgba(0,0,0,0.12)", borderRadius: "4px" }}>
              <CVPreview />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // ── Main Form ─────────────────────────────────────────────
  return (
    <Layout>
      <div className="cvform-wrapper">
        <div className="cvform-header">
          <div className="header-left">
            <span className="header-step">Step {currentStep} — {STEPS[currentStep - 1].label}</span>
          </div>
          <div className="header-right">
            <div className="template-selector">
              <label>Template</label>
              <select value={selectedTemplate} onChange={(e) => setSelectedTemplate(e.target.value)}>
                {TEMPLATES.map(t => <option key={t.key} value={t.key}>{t.label}</option>)}
              </select>
            </div>
            <button className="btn-preview-toggle" onClick={() => setShowPreview(!showPreview)}>
              {showPreview ? "📝 Edit" : "👁 Preview"}
            </button>
            <button className="btn-preview-toggle" style={{ display: "flex" }} onClick={() => navigate("/dashboard")}>
              📁 My CVs
            </button>
          </div>
        </div>

        <div className="cvform-body">
          <div className={`cvform-left ${showPreview ? "hidden-mobile" : ""}`}>
            <div className="step-nav">
              {STEPS.map((step) => (
                <button
                  key={step.id}
                  className={`step-btn ${currentStep === step.id ? "active" : ""} ${currentStep > step.id ? "done" : ""}`}
                  onClick={() => { if (step.id < currentStep) setCurrentStep(step.id); }}
                >
                  <span className="step-icon">{currentStep > step.id ? "✓" : step.icon}</span>
                  <span className="step-label">{step.label}</span>
                </button>
              ))}
            </div>

            <div className="form-content">{renderForm()}</div>

            <div className="form-nav-btns">
              {currentStep > 1 && (
                <button className="btn-back" onClick={() => setCurrentStep(currentStep - 1)}>← Back</button>
              )}
              {currentStep < 4 ? (
                <button className="btn-next" onClick={handleNext}>Next →</button>
              ) : (
                <button className="btn-generate" onClick={handleGenerate} disabled={saving}>
                  {saving ? "Saving…" : "Generate CV ✓"}
                </button>
              )}
            </div>
          </div>

          <div className={`cvform-right ${!showPreview ? "hidden-mobile" : ""}`}>
            <div className="preview-label">Live Preview</div>
            <div className="preview-container"><CVPreview /></div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CVForm;