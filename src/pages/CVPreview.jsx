import React from "react";
import { useCV } from "../context/CVContext";
import CreativeTemplate from "./CreativeTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";
import ClassicTemplate from "./ClassicTemplate";
import ModernTemplate from "./ModernTemplate";
import "./CVPreview.css";

const CVPreview = () => {
  const { cvData, selectedTemplate } = useCV();

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case "creative":      return <CreativeTemplate cvData={cvData} />;
      case "professional":  return <ProfessionalTemplate cvData={cvData} />;
      case "classic":       return <ClassicTemplate cvData={cvData} />;
      case "modern":        return <ModernTemplate cvData={cvData} />;
      default:              return <ProfessionalTemplate cvData={cvData} />;
    }
  };

  return (
    <div className="cv-preview-wrapper">
      {renderTemplate()}
    </div>
  );
};

export default CVPreview;
