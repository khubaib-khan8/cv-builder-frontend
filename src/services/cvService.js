// src/services/cvService.js
// API URL — local mein localhost, production mein Railway URL

const API = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}`
  : "http://localhost:5261/api";

const getToken = () => localStorage.getItem("cv_token");
const getUser  = () => {
  const u = localStorage.getItem("cv_user");
  return u ? JSON.parse(u) : null;
};

const authHeaders = () => ({
  "Content-Type": "application/json",
  "Authorization": `Bearer ${getToken()}`,
});

const toBackendModel = (cvData, selectedTemplate) => {
  const p = cvData.personalInfo;
  return {
    fullName:     `${p.firstName} ${p.lastName}`.trim(),
    email:        p.email,
    phone:        p.phone,
    address:      p.location,
    summary:      p.summary,
    templateName: selectedTemplate,
    experiences: cvData.experience.map(e => ({
      jobTitle:    e.jobTitle,
      company:     e.company,
      startDate:   e.startDate,
      endDate:     e.currentlyWorking ? "Present" : e.endDate,
      description: e.description,
    })),
    educations: cvData.education.map(e => ({
      degree:      e.degree,
      institution: e.institution,
      startYear:   e.startDate,
      endYear:     e.endDate,
    })),
    skills: cvData.skills.filter(Boolean).map(s => ({ name: s })),
  };
};

const toFrontendModel = (cv) => {
  const nameParts = (cv.fullName || "").split(" ");
  return {
    id:           cv.id,
    templateName: cv.templateName || "professional",
    createdAt:    cv.createdAt,
    cvData: {
      personalInfo: {
        firstName: nameParts[0] || "",
        lastName:  nameParts.slice(1).join(" ") || "",
        title:     "",
        email:     cv.email || "",
        phone:     cv.phone || "",
        location:  cv.address || "",
        summary:   cv.summary || "",
        photo:     null,
      },
      experience: (cv.experiences || []).map((e, i) => ({
        id:               i + 1,
        jobTitle:         e.jobTitle || "",
        company:          e.company  || "",
        startDate:        e.startDate || "",
        endDate:          e.endDate === "Present" ? "" : (e.endDate || ""),
        currentlyWorking: e.endDate === "Present",
        description:      e.description || "",
      })),
      education: (cv.educations || []).map((e, i) => ({
        id:          i + 1,
        degree:      e.degree      || "",
        institution: e.institution || "",
        startDate:   e.startYear   || "",
        endDate:     e.endYear     || "",
        grade:       "",
      })),
      skills:       (cv.skills || []).map(s => s.name || ""),
      projects:     [{ id: 1, name: "", description: "" }],
      achievements: [""],
    },
  };
};

export const saveCV = async (cvData, selectedTemplate) => {
  const res = await fetch(`${API}/cv`, {
    method:  "POST",
    headers: authHeaders(),
    body:    JSON.stringify(toBackendModel(cvData, selectedTemplate)),
  });
  if (!res.ok) throw new Error("Failed to save CV");
  return await res.json();
};

export const updateCV = async (id, cvData, selectedTemplate) => {
  const body = { id, ...toBackendModel(cvData, selectedTemplate) };
  const res  = await fetch(`${API}/cv/${id}`, {
    method:  "PUT",
    headers: authHeaders(),
    body:    JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Failed to update CV");
};

export const getAllCVs = async () => {
  const res = await fetch(`${API}/cv`, { headers: authHeaders() });
  if (!res.ok) throw new Error("Failed to fetch CVs");
  return (await res.json()).map(toFrontendModel);
};

export const deleteCV = async (id) => {
  const res = await fetch(`${API}/cv/${id}`, {
    method:  "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error("Failed to delete CV");
};

export { getUser, getToken };