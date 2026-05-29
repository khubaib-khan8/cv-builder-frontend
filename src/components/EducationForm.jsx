import React from "react";
import { useCV } from "../context/CVContext";
import "./Forms.css";

// validationErrors = array of {degree, institution, startDate, endDate, grade}
const EducationForm = ({ validationErrors = [] }) => {
  const { cvData, updateEducation } = useCV();
  const { education } = cvData;

  const handleChange = (id, field, value) => {
    const updated = education.map((edu) =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    updateEducation(updated);
  };

  const addEducation = () => {
    updateEducation([
      ...education,
      { id: Date.now(), degree: "", institution: "", startDate: "", endDate: "", grade: "" },
    ]);
  };

  const removeEducation = (id) => {
    updateEducation(education.filter((edu) => edu.id !== id));
  };

  return (
    <div className="form-section">
      <h2 className="section-title">Education</h2>

      {education.map((edu, index) => {
        const errs = validationErrors[index] || {};
        return (
          <div className="card-item" key={edu.id}>
            <div className="card-header">
              <span>Education {index + 1}</span>
              {education.length > 1 && (
                <button className="btn-remove" onClick={() => removeEducation(edu.id)}>✕</button>
              )}
            </div>

            <div className="form-group">
              <label>Degree / Qualification <span className="required">*</span></label>
              <input
                value={edu.degree}
                onChange={(e) => handleChange(edu.id, "degree", e.target.value)}
                placeholder="e.g. BS Software Engineering"
                className={errs.degree ? "input-err" : ""}
              />
              {errs.degree && <span className="err-msg">{errs.degree}</span>}
            </div>

            <div className="form-group">
              <label>Institution <span className="required">*</span></label>
              <input
                value={edu.institution}
                onChange={(e) => handleChange(edu.id, "institution", e.target.value)}
                placeholder="University / College Name"
                className={errs.institution ? "input-err" : ""}
              />
              {errs.institution && <span className="err-msg">{errs.institution}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Start Date <span className="required">*</span></label>
                <input
                  type="month"
                  value={edu.startDate}
                  onChange={(e) => handleChange(edu.id, "startDate", e.target.value)}
                  className={errs.startDate ? "input-err" : ""}
                />
                {errs.startDate && <span className="err-msg">{errs.startDate}</span>}
              </div>
              <div className="form-group">
                <label>End Date <span className="required">*</span></label>
                <input
                  type="month"
                  value={edu.endDate}
                  onChange={(e) => handleChange(edu.id, "endDate", e.target.value)}
                  className={errs.endDate ? "input-err" : ""}
                />
                {errs.endDate && <span className="err-msg">{errs.endDate}</span>}
              </div>
            </div>

            <div className="form-group">
              <label>Grade / CGPA</label>
              <input
                value={edu.grade}
                onChange={(e) => handleChange(edu.id, "grade", e.target.value)}
                placeholder="e.g. 3.5 / 4.0 or 850/1100"
                className={errs.grade ? "input-err" : ""}
              />
              {errs.grade && <span className="err-msg">{errs.grade}</span>}
            </div>
          </div>
        );
      })}

      <button className="btn-add" onClick={addEducation}>+ Add Education</button>
    </div>
  );
};

export default EducationForm;