import React from "react";
import "./ProfessionalTemplate.css";

const ProfessionalTemplate = ({ cvData }) => {
  const { personalInfo, experience, education, skills, projects, achievements } = cvData;

  return (
    <div className="pro-cv">
      {/* HEADER */}
      <header className="pro-header">
        <div className="pro-header-inner">
          <h1 className="pro-name">
            {personalInfo.firstName || "Your"} {personalInfo.lastName || "Name"}
          </h1>
          <p className="pro-title">{personalInfo.title || "Professional Title"}</p>
        </div>
      </header>

      {/* BODY — two columns */}
      <div className="pro-body">

        {/* LEFT */}
        <aside className="pro-left">
          {personalInfo.summary && (
            <div className="pro-left-section">
              <h3 className="pro-left-heading">PROFILE</h3>
              <p className="pro-left-text">{personalInfo.summary}</p>
            </div>
          )}

          <div className="pro-left-divider" />

          {(personalInfo.phone || personalInfo.email || personalInfo.location) && (
            <div className="pro-left-section">
              <h3 className="pro-left-heading">CONTACT ME</h3>
              {personalInfo.phone && (
                <p className="pro-contact-item">📞 {personalInfo.phone}</p>
              )}
              {personalInfo.email && (
                <p className="pro-contact-item">✉ {personalInfo.email}</p>
              )}
              {personalInfo.location && (
                <p className="pro-contact-item">📍 {personalInfo.location}</p>
              )}
            </div>
          )}

          {skills.some(s => s) && (
            <div className="pro-left-section">
              <h3 className="pro-left-heading">COMPUTER SKILLS</h3>
              <ul className="pro-skills-list">
                {skills.filter(s => s).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {achievements.some(a => a) && (
            <div className="pro-left-section">
              <h3 className="pro-left-heading">ACHIEVEMENTS</h3>
              <ul className="pro-skills-list">
                {achievements.filter(a => a).map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* RIGHT */}
        <main className="pro-right">
          {experience.some(e => e.jobTitle) && (
            <div className="pro-right-section">
              <h3 className="pro-right-heading">
                <span className="pro-arrow">▶</span> WORK EXPERIENCE
              </h3>
              {experience.map((exp, i) => exp.jobTitle ? (
                <div className="pro-entry" key={i}>
                  <div className="pro-entry-top">
                    <strong>{exp.company || exp.jobTitle}</strong>
                    <span className="pro-entry-date">{exp.startDate} – {exp.endDate || "Present"}</span>
                  </div>
                  <p className="pro-entry-role">{exp.jobTitle}</p>
                  {exp.description && <p className="pro-entry-desc">{exp.description}</p>}
                </div>
              ) : null)}
            </div>
          )}

          {education.some(e => e.degree) && (
            <div className="pro-right-section">
              <h3 className="pro-right-heading">
                <span className="pro-arrow">▶</span> EDUCATION
              </h3>
              {education.map((edu, i) => edu.degree ? (
                <div className="pro-entry" key={i}>
                  <div className="pro-entry-top">
                    <strong>{edu.institution}</strong>
                    <span className="pro-entry-date">{edu.startDate} – {edu.endDate}</span>
                  </div>
                  <p className="pro-entry-role">{edu.degree}</p>
                  {edu.grade && <p className="pro-entry-desc">Grade: {edu.grade}</p>}
                </div>
              ) : null)}
            </div>
          )}

          {projects.some(p => p.name) && (
            <div className="pro-right-section">
              <h3 className="pro-right-heading">
                <span className="pro-arrow">▶</span> PROJECTS
              </h3>
              {projects.map((proj, i) => proj.name ? (
                <div className="pro-entry" key={i}>
                  <strong>{proj.name}</strong>
                  {proj.description && <p className="pro-entry-desc">{proj.description}</p>}
                </div>
              ) : null)}
            </div>
          )}

          <div className="pro-right-section">
            <h3 className="pro-right-heading">
              <span className="pro-arrow">▶</span> VOLUNTEER EXPERIENCE
            </h3>
            <p className="pro-entry-desc" style={{ color: '#aaa', fontStyle: 'italic' }}>
              Add volunteer experience via additional sections.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;
