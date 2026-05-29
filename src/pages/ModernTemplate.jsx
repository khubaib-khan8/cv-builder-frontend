import React from "react";
import "./ModernTemplate.css";

const ModernTemplate = ({ cvData }) => {
  const { personalInfo, experience, education, skills, projects, achievements } = cvData;

  return (
    <div className="modern-cv">
      {/* HEADER */}
      <header className="modern-header">
        <div className="modern-header-left">
          <h1 className="modern-name">
            {personalInfo.firstName || "Your"} {personalInfo.lastName || "Name"}
          </h1>
          <p className="modern-role">{personalInfo.title || "Professional Title"}</p>
        </div>
        <div className="modern-header-right">
          {personalInfo.phone && <span>📞 {personalInfo.phone}</span>}
          {personalInfo.email && <span>✉ {personalInfo.email}</span>}
          {personalInfo.location && <span>📍 {personalInfo.location}</span>}
        </div>
      </header>

      <div className="modern-top-line" />

      {/* CONTACT ROW */}
      <div className="modern-contact-row">
        <span className="modern-contact-label">CONTACT</span>
        <div className="modern-contact-items">
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </div>

      <div className="modern-divider" />

      {/* SECTIONS */}
      {personalInfo.summary && (
        <section className="modern-section">
          <div className="modern-section-label">PROFESSIONAL SUMMARY</div>
          <div className="modern-section-content">
            <p className="modern-body-text">{personalInfo.summary}</p>
          </div>
        </section>
      )}

      {experience.some(e => e.jobTitle) && (
        <section className="modern-section">
          <div className="modern-section-label">PROFESSIONAL EXPERIENCE</div>
          <div className="modern-section-content">
            {experience.map((exp, i) => exp.jobTitle ? (
              <div className="modern-entry" key={i}>
                <div className="modern-entry-header">
                  <div>
                    <strong className="modern-entry-title">{exp.jobTitle}</strong>
                    <span className="modern-entry-company"> | {exp.company}</span>
                  </div>
                  <span className="modern-entry-date">{exp.startDate} – {exp.endDate || "Present"}</span>
                </div>
                {exp.description && (
                  <ul className="modern-bullets">
                    {exp.description.split('\n').filter(l => l.trim()).map((line, j) => (
                      <li key={j}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null)}
          </div>
        </section>
      )}

      {education.some(e => e.degree) && (
        <section className="modern-section">
          <div className="modern-section-label">EDUCATION</div>
          <div className="modern-section-content">
            {education.map((edu, i) => edu.degree ? (
              <div className="modern-entry" key={i}>
                <div className="modern-entry-header">
                  <div>
                    <strong className="modern-entry-title">{edu.institution}</strong>
                    <span className="modern-entry-company"> | {edu.degree}</span>
                  </div>
                  <span className="modern-entry-date">{edu.startDate} – {edu.endDate}</span>
                </div>
                {edu.grade && (
                  <ul className="modern-bullets">
                    <li>Grade: {edu.grade}</li>
                  </ul>
                )}
              </div>
            ) : null)}
          </div>
        </section>
      )}

      {skills.some(s => s) && (
        <section className="modern-section">
          <div className="modern-section-label">SKILLS</div>
          <div className="modern-section-content">
            <div className="modern-skills-grid">
              {skills.filter(s => s).map((s, i) => (
                <span className="modern-skill-item" key={i}>{s}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {projects.some(p => p.name) && (
        <section className="modern-section">
          <div className="modern-section-label">PROJECTS</div>
          <div className="modern-section-content">
            {projects.map((proj, i) => proj.name ? (
              <div className="modern-entry" key={i}>
                <strong className="modern-entry-title">{proj.name}</strong>
                {proj.description && <p className="modern-body-text" style={{marginTop:3}}>{proj.description}</p>}
              </div>
            ) : null)}
          </div>
        </section>
      )}

      {achievements.some(a => a) && (
        <section className="modern-section">
          <div className="modern-section-label">CERTIFICATES</div>
          <div className="modern-section-content">
            <div className="modern-certs-grid">
              {achievements.filter(a => a).map((a, i) => (
                <span className="modern-cert-item" key={i}>{a}</span>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ModernTemplate;
