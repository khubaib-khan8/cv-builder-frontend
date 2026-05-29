import React from "react";
import "./ClassicTemplate.css";

const ClassicTemplate = ({ cvData }) => {
  const { personalInfo, experience, education, skills, projects, achievements } = cvData;

  return (
    <div className="classic-cv">
      {/* NAME BLOCK */}
      <header className="classic-header">
        <h1 className="classic-name">
          {personalInfo.firstName || "Your"} {personalInfo.lastName || "Name"}
        </h1>
        <p className="classic-title">{personalInfo.title || "Professional Title"}</p>
        <div className="classic-header-line" />
      </header>

      {/* CAREER OBJECTIVE */}
      {personalInfo.summary && (
        <section className="classic-summary-section">
          <h2 className="classic-section-heading">CAREER OBJECTIVE</h2>
          <p className="classic-summary-text">{personalInfo.summary}</p>
          <div className="classic-divider" />
        </section>
      )}

      {/* TWO COLUMN BODY */}
      <div className="classic-body">
        {/* LEFT */}
        <div className="classic-left">
          {(personalInfo.phone || personalInfo.email || personalInfo.location) && (
            <div className="classic-left-block">
              <h3 className="classic-left-heading">HOW TO REACH ME:</h3>
              {personalInfo.phone && <p>Home: {personalInfo.phone}</p>}
              {personalInfo.email && <p>{personalInfo.email}</p>}
              {personalInfo.location && <p>{personalInfo.location}</p>}
            </div>
          )}

          {skills.some(s => s) && (
            <div className="classic-left-block">
              <h3 className="classic-left-heading">PROFESSIONAL SKILLS</h3>
              <ul className="classic-left-list">
                {skills.filter(s => s).map((s, i) => (
                  <li key={i}>- {s}</li>
                ))}
              </ul>
            </div>
          )}

          {achievements.some(a => a) && (
            <div className="classic-left-block">
              <h3 className="classic-left-heading">CHARACTER</h3>
              <ul className="classic-left-list">
                {achievements.filter(a => a).map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="classic-right">
          {experience.some(e => e.jobTitle) && (
            <div className="classic-right-block">
              <h3 className="classic-right-heading">WORK EXPERIENCE</h3>
              {experience.map((exp, i) => exp.jobTitle ? (
                <div className="classic-entry" key={i}>
                  <div className="classic-entry-title-row">
                    <strong>{exp.jobTitle}</strong>
                    <span className="classic-entry-date">{exp.startDate} – {exp.endDate || "Present"}</span>
                  </div>
                  <p className="classic-entry-company">{exp.company}</p>
                  {exp.description && (
                    <ul className="classic-entry-bullets">
                      {exp.description.split('\n').filter(l => l.trim()).map((line, j) => (
                        <li key={j}>{line}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null)}
            </div>
          )}

          {education.some(e => e.degree) && (
            <div className="classic-right-block">
              <h3 className="classic-right-heading">EDUCATIONAL TRAINING</h3>
              {education.map((edu, i) => edu.degree ? (
                <div className="classic-entry" key={i}>
                  <strong>{edu.institution}</strong>
                  <p className="classic-entry-company">{edu.degree}</p>
                  <p className="classic-entry-date-text">{edu.startDate} – {edu.endDate}</p>
                  {edu.grade && <p className="classic-entry-company">Grade: {edu.grade}</p>}
                </div>
              ) : null)}
            </div>
          )}

          {projects.some(p => p.name) && (
            <div className="classic-right-block">
              <h3 className="classic-right-heading">PROJECTS</h3>
              {projects.map((proj, i) => proj.name ? (
                <div className="classic-entry" key={i}>
                  <strong>{proj.name}</strong>
                  {proj.description && <p className="classic-entry-company">{proj.description}</p>}
                </div>
              ) : null)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassicTemplate;
