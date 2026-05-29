// src/validation.js

// ── Step 1: Personal Info ─────────────────────────────────────
export const validatePersonalInfo = (personalInfo) => {
  const errors = {};
  const { firstName, lastName, title, email, phone } = personalInfo;

  if (!firstName?.trim()) errors.firstName = "First name is required";
  if (!lastName?.trim())  errors.lastName  = "Last name is required";
  if (!title?.trim())     errors.title     = "Professional title is required";
  if (!email?.trim())     errors.email     = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                          errors.email     = "Enter a valid email address";
  if (!phone?.trim())     errors.phone     = "Phone number is required";
  else if (!/^[0-9+\-\s()]+$/.test(phone))
                          errors.phone     = "Phone can only contain numbers";

  return errors;
};

// ── Step 2: Experience ────────────────────────────────────────
export const validateExperience = (experience) => {
  // Returns array of error objects (one per experience entry)
  return experience.map((exp) => {
    const errors = {};

    if (!exp.jobTitle?.trim())    errors.jobTitle    = "Job title is required";
    if (!exp.company?.trim())     errors.company     = "Company name is required";
    if (!exp.startDate?.trim())   errors.startDate   = "Start date is required";

    if (!exp.currentlyWorking) {
      if (!exp.endDate?.trim())   errors.endDate     = "End date is required";
      else if (exp.startDate && new Date(exp.startDate) >= new Date(exp.endDate))
                                  errors.endDate     = "End date must be after start date";
    }

    if (!exp.description?.trim()) errors.description = "Description is required";

    return errors;
  });
};

export const hasExpErrors = (errorsArr) =>
  errorsArr.some((e) => Object.keys(e).length > 0);

// ── Step 3: Education ─────────────────────────────────────────
export const validateEducation = (education) => {
  return education.map((edu) => {
    const errors = {};

    if (!edu.degree?.trim())      errors.degree      = "Degree is required";
    if (!edu.institution?.trim()) errors.institution = "Institution is required";
    if (!edu.startDate?.trim())   errors.startDate   = "Start date is required";
    if (!edu.endDate?.trim())     errors.endDate     = "End date is required";
    else if (edu.startDate && new Date(edu.startDate) >= new Date(edu.endDate))
                                  errors.endDate     = "End date must be after start date";

    if (edu.grade?.trim() && !/^[0-9./]+$/.test(edu.grade))
                                  errors.grade       = "Grade must be a number";

    return errors;
  });
};

export const hasEduErrors = (errorsArr) =>
  errorsArr.some((e) => Object.keys(e).length > 0);

// ── Step 4: Skills ────────────────────────────────────────────
export const validateSkills = (skills) => {
  const filled = skills.filter((s) => s?.trim());
  if (filled.length === 0) return "Please add at least one skill";
  return null;
};