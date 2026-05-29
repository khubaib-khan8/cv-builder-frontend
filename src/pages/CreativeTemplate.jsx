import React from "react";
import "./CreativeTemplate.css";

const CreativeTemplate = ({ cvData }) => {
  const { personalInfo, experience, education, skills, projects, achievements } = cvData;

  const fullName = `${personalInfo.firstName || "Your"} ${personalInfo.lastName || "Name"}`;

  return (
    <div className="creative-cv">
      {/* SIDEBAR */}
      <aside className="cv-sidebar">
        {/* Photo */}
        <div className="cv-photo-wrap">
          {personalInfo.photo ? (
            <img src={personalInfo.photo} alt="Profile" className="cv-photo" />
          ) : (
            <div className="cv-photo-placeholder">
              <span>👤</span>
            </div>
          )}
        </div>

        {/* Name on sidebar top */}
        <div className="cv-sidebar-name">
          <h1>{personalInfo.firstName || "First"}</h1>
          <h1>{personalInfo.lastName || "Last"}</h1>
          <p className="cv-sidebar-title">{personalInfo.title || "Professional Title"}</p>
        </div>

        {/* Contact */}
        {(personalInfo.phone || personalInfo.email || personalInfo.location) && (
          <div className="cv-sidebar-section">
            <h3 className="cv-sidebar-heading">
              <span className="cv-icon">📞</span> CONTACT
            </h3>
            {personalInfo.phone && <p>{personalInfo.phone}</p>}
            {personalInfo.email && <p>{personalInfo.email}</p>}
            {personalInfo.location && <p>{personalInfo.location}</p>}
          </div>
        )}

        {/* Education */}
        {education.some(e => e.degree) && (
          <div className="cv-sidebar-section">
            <h3 className="cv-sidebar-heading">
              <span className="cv-icon">🎓</span> EDUCATION
            </h3>
            {education.map((edu, i) => edu.degree ? (
              <div className="cv-sidebar-edu" key={i}>
                <strong>{edu.institution}</strong>
                <p>{edu.degree}</p>
                <p className="cv-dates">{edu.startDate} – {edu.endDate}</p>
                {edu.grade && <p className="cv-dates">Grade: {edu.grade}</p>}
              </div>
            ) : null)}
          </div>
        )}

        {/* Skills */}
        {skills.some(s => s) && (
          <div className="cv-sidebar-section">
            <h3 className="cv-sidebar-heading">
              <span className="cv-icon">⚡</span> SKILLS
            </h3>
            <ul className="cv-sidebar-skills">
              {skills.filter(s => s).map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Languages / Achievements */}
        {achievements.some(a => a) && (
          <div className="cv-sidebar-section">
            <h3 className="cv-sidebar-heading">
              <span className="cv-icon">🏆</span> ACHIEVEMENTS
            </h3>
            <ul className="cv-sidebar-skills">
              {achievements.filter(a => a).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      {/* MAIN */}
      <main className="cv-main">
        {/* About Me / Summary */}
        {personalInfo.summary && (
          <div className="cv-main-section">
            <h2 className="cv-main-heading">
              <span className="cv-heading-icon">👤</span> ABOUT ME
            </h2>
            <p className="cv-summary">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.some(e => e.jobTitle) && (
          <div className="cv-main-section">
            <h2 className="cv-main-heading">
              <span className="cv-heading-icon">💼</span> EXPERIENCE
            </h2>
            {experience.map((exp, i) => exp.jobTitle ? (
              <div className="cv-exp-item" key={i}>
                <div className="cv-exp-header">
                  <div>
                    <strong className="cv-job-title">{exp.jobTitle}</strong>
                    <span className="cv-company">{exp.company}</span>
                  </div>
                  <span className="cv-date-badge">{exp.startDate} – {exp.endDate || "Present"}</span>
                </div>
                {exp.description && <p className="cv-exp-desc">{exp.description}</p>}
              </div>
            ) : null)}
          </div>
        )}

        {/* Projects */}
        {projects.some(p => p.name) && (
          <div className="cv-main-section">
            <h2 className="cv-main-heading">
              <span className="cv-heading-icon">🚀</span> PROJECTS
            </h2>
            {projects.map((proj, i) => proj.name ? (
              <div className="cv-exp-item" key={i}>
                <strong className="cv-job-title">{proj.name}</strong>
                {proj.description && <p className="cv-exp-desc">{proj.description}</p>}
              </div>
            ) : null)}
          </div>
        )}

        {/* References row */}
        <div className="cv-references">
          <p className="cv-ref-note">References available upon request.</p>
        </div>
      </main>
    </div>
  );
};

export default CreativeTemplate;
