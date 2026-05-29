import React, { useRef } from "react";
import { useCV } from "../context/CVContext";
import "./Forms.css";

const PersonalInfoForm = ({ showPhoto = false, validationErrors = {} }) => {
  const { cvData, updatePersonalInfo } = useCV();
  const { personalInfo } = cvData;
  const fileRef = useRef();

  const handleChange = (e) => {
    updatePersonalInfo({ [e.target.name]: e.target.value });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => updatePersonalInfo({ photo: reader.result });
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="form-section">
      <h2 className="section-title">Personal Information</h2>

      {/* Photo — only for Creative template */}
      {showPhoto && (
        <div className="photo-upload" onClick={() => fileRef.current.click()}>
          {personalInfo.photo ? (
            <img src={personalInfo.photo} alt="Profile" className="photo-preview" />
          ) : (
            <div className="photo-placeholder">
              <span>📷</span>
              <p>Upload Photo</p>
            </div>
          )}
          <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} hidden />
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label>First Name <span className="required">*</span></label>
          <input
            name="firstName"
            value={personalInfo.firstName}
            onChange={handleChange}
            placeholder="Your name"
            className={validationErrors.firstName ? "input-err" : ""}
          />
          {validationErrors.firstName && <span className="err-msg">{validationErrors.firstName}</span>}
        </div>
        <div className="form-group">
          <label>Last Name <span className="required">*</span></label>
          <input
            name="lastName"
            value={personalInfo.lastName}
            onChange={handleChange}
            placeholder="Last name"
            className={validationErrors.lastName ? "input-err" : ""}
          />
          {validationErrors.lastName && <span className="err-msg">{validationErrors.lastName}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Professional Title <span className="required">*</span></label>
        <input
          name="title"
          value={personalInfo.title}
          onChange={handleChange}
          placeholder="e.g. Full-Stack Software Engineer"
          className={validationErrors.title ? "input-err" : ""}
        />
        {validationErrors.title && <span className="err-msg">{validationErrors.title}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Email <span className="required">*</span></label>
          <input
            name="email"
            value={personalInfo.email}
            onChange={handleChange}
            placeholder="email@example.com"
            className={validationErrors.email ? "input-err" : ""}
          />
          {validationErrors.email && <span className="err-msg">{validationErrors.email}</span>}
        </div>
        <div className="form-group">
          <label>Phone <span className="required">*</span></label>
          <input
            name="phone"
            value={personalInfo.phone}
            onChange={handleChange}
            placeholder="0300-0000000"
            className={validationErrors.phone ? "input-err" : ""}
          />
          {validationErrors.phone && <span className="err-msg">{validationErrors.phone}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Location</label>
        <input
          name="location"
          value={personalInfo.location}
          onChange={handleChange}
          placeholder="City, Country"
        />
      </div>

      <div className="form-group">
        <label>Professional Summary</label>
        <textarea
          name="summary"
          value={personalInfo.summary}
          onChange={handleChange}
          placeholder="Write a brief professional summary..."
          rows={4}
        />
      </div>

      {Object.keys(validationErrors).length > 0 && (
        <div className="validation-banner">
          ⚠ Please fill all required fields before continuing.
        </div>
      )}
    </div>
  );
};

export default PersonalInfoForm;