import React from "react";
import { useCV } from "../context/CVContext";
import "./Forms.css";

// validationErrors = array of {jobTitle, company, startDate, endDate, description}
const ExperienceForm = ({ validationErrors = [] }) => {
  const { cvData, updateExperience } = useCV();
  const { experience } = cvData;

  const handleChange = (id, field, value) => {
    const updated = experience.map((exp) =>
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    updateExperience(updated);
  };

  const addExperience = () => {
    updateExperience([
      ...experience,
      { id: Date.now(), jobTitle: "", company: "", startDate: "", endDate: "", currentlyWorking: false, description: "" },
    ]);
  };

  const removeExperience = (id) => {
    updateExperience(experience.filter((exp) => exp.id !== id));
  };

  return (
    <div className="form-section">
      <h2 className="section-title">Work Experience</h2>

      {experience.map((exp, index) => {
        const errs = validationErrors[index] || {};
        return (
          <div className="card-item" key={exp.id}>
            <div className="card-header">
              <span>Experience {index + 1}</span>
              {experience.length > 1 && (
                <button className="btn-remove" onClick={() => removeExperience(exp.id)}>✕</button>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Job Title <span className="required">*</span></label>
                <input
                  value={exp.jobTitle}
                  onChange={(e) => handleChange(exp.id, "jobTitle", e.target.value)}
                  placeholder="Job Title"
                  className={errs.jobTitle ? "input-err" : ""}
                />
                {errs.jobTitle && <span className="err-msg">{errs.jobTitle}</span>}
              </div>
              <div className="form-group">
                <label>Company <span className="required">*</span></label>
                <input
                  value={exp.company}
                  onChange={(e) => handleChange(exp.id, "company", e.target.value)}
                  placeholder="Company Name"
                  className={errs.company ? "input-err" : ""}
                />
                {errs.company && <span className="err-msg">{errs.company}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Start Date <span className="required">*</span></label>
                <input
                  type="month"
                  value={exp.startDate}
                  onChange={(e) => handleChange(exp.id, "startDate", e.target.value)}
                  className={errs.startDate ? "input-err" : ""}
                />
                {errs.startDate && <span className="err-msg">{errs.startDate}</span>}
              </div>
              <div className="form-group">
                <label>End Date <span className="required">*</span></label>
                <input
                  type="month"
                  value={exp.endDate}
                  disabled={exp.currentlyWorking}
                  onChange={(e) => handleChange(exp.id, "endDate", e.target.value)}
                  placeholder="Present"
                  className={errs.endDate ? "input-err" : ""}
                />
                {errs.endDate && <span className="err-msg">{errs.endDate}</span>}
                <label className="checkbox-label" style={{ marginTop: "6px", display: "flex", alignItems: "center", gap: "6px", fontSize: ".82rem", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={exp.currentlyWorking || false}
                    onChange={(e) => handleChange(exp.id, "currentlyWorking", e.target.checked)}
                  />
                  Currently working here
                </label>
              </div>
            </div>

            <div className="form-group">
              <label>Key Responsibilities & Achievements <span className="required">*</span></label>
              <textarea
                value={exp.description}
                onChange={(e) => handleChange(exp.id, "description", e.target.value)}
                placeholder="Describe your responsibilities and achievements..."
                rows={4}
                className={errs.description ? "input-err" : ""}
              />
              {errs.description && <span className="err-msg">{errs.description}</span>}
            </div>
          </div>
        );
      })}

      <button className="btn-add" onClick={addExperience}>+ Add Experience</button>
    </div>
  );
};

export default ExperienceForm;