// src/context/CVContext.js
import React, { createContext, useContext, useState } from "react";

const CVContext = createContext();

export const CVProvider = ({ children }) => {
  const [cvData, setCvData] = useState({
    personalInfo: {
      firstName: "", lastName: "", title: "",
      email: "", phone: "", location: "", summary: "", photo: null,
    },
    experience:   [{ id: 1, jobTitle: "", company: "", startDate: "", endDate: "", currentlyWorking: false, description: "" }],
    education:    [{ id: 1, degree: "", institution: "", startDate: "", endDate: "", grade: "" }],
    skills:       [""],
    projects:     [{ id: 1, name: "", description: "" }],
    achievements: [""],
  });

  const [selectedTemplate, setSelectedTemplate] = useState("professional");
  const [currentStep,      setCurrentStep]      = useState(1);
  const [savedCVId,        setSavedCVId]        = useState(null); // track if CV is already saved

  const updatePersonalInfo  = (data) => setCvData(p => ({ ...p, personalInfo: { ...p.personalInfo, ...data } }));
  const updateExperience    = (data) => setCvData(p => ({ ...p, experience: data }));
  const updateEducation     = (data) => setCvData(p => ({ ...p, education: data }));
  const updateSkills        = (data) => setCvData(p => ({ ...p, skills: data }));
  const updateProjects      = (data) => setCvData(p => ({ ...p, projects: data }));
  const updateAchievements  = (data) => setCvData(p => ({ ...p, achievements: data }));

  // Load a saved CV into context (for editing from Dashboard)
  const loadCV = (savedCV) => {
    setCvData(savedCV.cvData);
    setSelectedTemplate(savedCV.templateName || "professional");
    setSavedCVId(savedCV.id);
  };

  // Reset to blank
  const resetCV = () => {
    setCvData({
      personalInfo: { firstName: "", lastName: "", title: "", email: "", phone: "", location: "", summary: "", photo: null },
      experience:   [{ id: 1, jobTitle: "", company: "", startDate: "", endDate: "", currentlyWorking: false, description: "" }],
      education:    [{ id: 1, degree: "", institution: "", startDate: "", endDate: "", grade: "" }],
      skills:       [""],
      projects:     [{ id: 1, name: "", description: "" }],
      achievements: [""],
    });
    setSelectedTemplate("professional");
    setSavedCVId(null);
  };

  return (
    <CVContext.Provider value={{
      cvData, selectedTemplate, setSelectedTemplate,
      currentStep, setCurrentStep,
      savedCVId, setSavedCVId,
      updatePersonalInfo, updateExperience, updateEducation,
      updateSkills, updateProjects, updateAchievements,
      loadCV, resetCV,
    }}>
      {children}
    </CVContext.Provider>
  );
};

export const useCV = () => useContext(CVContext);