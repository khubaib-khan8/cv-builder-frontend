import React from "react";
import { useCV } from "../context/CVContext";
import "./Forms.css";

// skillsError = string | null
const SkillsForm = ({ skillsError = null }) => {
  const { cvData, updateSkills, updateProjects, updateAchievements } = useCV();
  const { skills, projects, achievements } = cvData;

  // Skills
  const handleSkillChange = (index, value) => {
    const updated = [...skills];
    updated[index] = value;
    updateSkills(updated);
  };
  const addSkill = () => updateSkills([...skills, ""]);
  const removeSkill = (index) => updateSkills(skills.filter((_, i) => i !== index));

  // Projects
  const handleProjectChange = (id, field, value) => {
    const updated = projects.map((p) => (p.id === id ? { ...p, [field]: value } : p));
    updateProjects(updated);
  };
  const addProject = () =>
    updateProjects([...projects, { id: Date.now(), name: "", description: "" }]);
  const removeProject = (id) => updateProjects(projects.filter((p) => p.id !== id));

  // Achievements
  const handleAchievementChange = (index, value) => {
    const updated = [...achievements];
    updated[index] = value;
    updateAchievements(updated);
  };
  const addAchievement = () => updateAchievements([...achievements, ""]);
  const removeAchievement = (index) =>
    updateAchievements(achievements.filter((_, i) => i !== index));

  return (
    <div className="form-section">

      {/* SKILLS */}
      <h2 className="section-title">Skills <span className="required">*</span></h2>
      {skillsError && <div className="validation-banner">⚠ {skillsError}</div>}
      <div className="tags-container">
        {skills.map((skill, index) => (
          <div className="tag-input-row" key={index}>
            <input
              value={skill}
              onChange={(e) => handleSkillChange(index, e.target.value)}
              placeholder="e.g. React JS, .NET, Flutter"
              className={skillsError ? "input-err" : ""}
            />
            {skills.length > 1 && (
              <button className="btn-remove" onClick={() => removeSkill(index)}>✕</button>
            )}
          </div>
        ))}
      </div>
      <button className="btn-add" onClick={addSkill}>+ Add Skill</button>

      {/* PROJECTS */}
      <h2 className="section-title" style={{ marginTop: "2rem" }}>Projects</h2>
      {projects.map((project, index) => (
        <div className="card-item" key={project.id}>
          <div className="card-header">
            <span>Project {index + 1}</span>
            {projects.length > 1 && (
              <button className="btn-remove" onClick={() => removeProject(project.id)}>✕</button>
            )}
          </div>
          <div className="form-group">
            <label>Project Name</label>
            <input
              value={project.name}
              onChange={(e) => handleProjectChange(project.id, "name", e.target.value)}
              placeholder="e.g. AI CV Builder"
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={project.description}
              onChange={(e) => handleProjectChange(project.id, "description", e.target.value)}
              placeholder="Brief description of the project..."
              rows={3}
            />
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={addProject}>+ Add Project</button>

      {/* ACHIEVEMENTS */}
      <h2 className="section-title" style={{ marginTop: "2rem" }}>Achievements</h2>
      {achievements.map((ach, index) => (
        <div className="tag-input-row" key={index}>
          <input
            value={ach}
            onChange={(e) => handleAchievementChange(index, e.target.value)}
            placeholder="e.g. Best Web Developer Shield 2023"
          />
          {achievements.length > 1 && (
            <button className="btn-remove" onClick={() => removeAchievement(index)}>✕</button>
          )}
        </div>
      ))}
      <button className="btn-add" onClick={addAchievement}>+ Add Achievement</button>
    </div>
  );
};

export default SkillsForm;