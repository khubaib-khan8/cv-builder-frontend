// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CVProvider } from "./context/CVContext";
import Home         from "./pages/Home";
import CVForm       from "./pages/CVForm";
import Templates    from "./pages/Templates";
import Login        from "./pages/Login";
import Signup       from "./pages/Signup";
import ResumeReview from "./pages/ResumeReview";
import Dashboard    from "./pages/Dashboard";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <CVProvider>
        <Routes>
          <Route path="/"              element={<Home />}         />
          <Route path="/cv-builder"    element={<CVForm />}       />
          <Route path="/templates"     element={<Templates />}    />
          <Route path="/resume-review" element={<ResumeReview />} />
          <Route path="/dashboard"     element={<Dashboard />}    />
          <Route path="/login"         element={<Login />}        />
          <Route path="/signup"        element={<Signup />}       />
        </Routes>
      </CVProvider>
    </BrowserRouter>
  );
}

export default App;