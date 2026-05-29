import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import "./ResumeReview.css";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL        = "llama-3.1-8b-instant";

const loadScript = (src) => new Promise((res, rej) => {
  if (document.querySelector(`script[src="${src}"]`)) { res(); return; }
  const s = document.createElement("script");
  s.src = src; s.onload = res; s.onerror = rej;
  document.head.appendChild(s);
});

const GaugeChart = ({ score }) => {
  const pct   = score / 10;
  const r     = 70; const cx = 90; const cy = 90;
  const start = Math.PI; const end = 2 * Math.PI;
  const angle = start + pct * Math.PI;
  const x1 = cx + r * Math.cos(start); const y1 = cy + r * Math.sin(start);
  const x2 = cx + r * Math.cos(end);   const y2 = cy + r * Math.sin(end);
  const fx = cx + r * Math.cos(angle); const fy = cy + r * Math.sin(angle);
  const large = pct > 0.5 ? 1 : 0;
  const color = score >= 8 ? "#22c55e" : score >= 6 ? "#f59e0b" : "#ef4444";
  return (
    <svg viewBox="0 0 180 100" className="gauge-svg">
      <path d={`M ${x1} ${y1} A ${r} ${r} 0 1 1 ${x2} ${y2}`}
        fill="none" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" />
      {score > 0 && <path d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${fx} ${fy}`}
        fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" />}
      <text x="90" y="82" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">{score.toFixed(1)}</text>
      <text x="90" y="96" textAnchor="middle" fontSize="9" fill="#94a3b8">/ 10</text>
    </svg>
  );
};

const sc = (s) => s >= 8 ? "#22c55e" : s >= 6 ? "#f59e0b" : "#ef4444";

export default function ResumeReview() {
  const navigate = useNavigate();
  const fileRef  = useRef();
  const apiKey   = process.env.REACT_APP_GROQ_API_KEY;

  const [mode,          setMode]          = useState("upload");
  const [pastedCV,      setPastedCV]      = useState("");
  const [fileName,      setFileName]      = useState("");
  const [cvText,        setCvText]        = useState("");
  const [extracting,    setExtracting]    = useState(false);
  const [extractStatus, setExtractStatus] = useState("");
  const [review,        setReview]        = useState(null);
  const [loading,       setLoading]       = useState(false);
  const [error,         setError]         = useState("");
  const [activeInline,  setActiveInline]  = useState(null);
  const [resumeCount,   setResumeCount]   = useState(0);

  const extractPdfText = async (arrayBuffer) => {
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      fullText += content.items.map(item => item.str).join(" ") + "\n";
    }
    return { text: fullText.trim(), pdf };
  };

  const ocrPdf = async (pdf) => {
    await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
    setExtractStatus("Starting OCR on PDF images…");
    const worker = await window.Tesseract.createWorker("eng");
    let fullText = "";
    for (let i = 1; i <= Math.min(pdf.numPages, 3); i++) {
      setExtractStatus(`Reading page ${i} of ${Math.min(pdf.numPages, 3)} with OCR…`);
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 2 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width; canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      const { data: { text } } = await worker.recognize(canvas);
      fullText += text + "\n";
    }
    await worker.terminate();
    return fullText.trim();
  };

  const extractText = async (file) => {
    setFileName(file.name); setError(""); setCvText(""); setExtractStatus("");
    const ext = file.name.split(".").pop().toLowerCase();
    if (ext === "pdf") {
      setExtracting(true);
      try {
        setExtractStatus("Reading PDF text…");
        const arrayBuffer = await file.arrayBuffer();
        const { text, pdf } = await extractPdfText(arrayBuffer);
        if (text.length > 100) {
          setCvText(text.slice(0, 4000));
          setExtractStatus("✅ PDF text extracted successfully!");
        } else {
          setExtractStatus("PDF is image-based — running OCR (20-30 sec)…");
          const ocrText = await ocrPdf(pdf);
          if (ocrText.length > 50) {
            setCvText(ocrText.slice(0, 4000));
            setExtractStatus("✅ OCR completed — text extracted!");
          } else {
            setError("Could not read this PDF. Please paste your CV text instead.");
            setMode("paste");
          }
        }
      } catch { setError("PDF reading failed. Please paste your CV text instead."); setMode("paste"); }
      finally { setExtracting(false); }
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => { setCvText(ev.target.result.slice(0, 4000)); setExtractStatus("✅ File read successfully!"); };
    reader.readAsText(file);
  };

  const handleFileChange = (e) => { const f = e.target.files[0]; if (f) extractText(f); };
  const handleDrop = (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) extractText(f); };

  const analyzeCV = async (text) => {
    if (!apiKey)       { setError("Add REACT_APP_GROQ_API_KEY to your .env file."); return; }
    if (!text?.trim()) { setError("CV is empty. Upload a file or paste your CV."); return; }
    setLoading(true); setError(""); setReview(null);
    const prompt = `You are an expert CV reviewer with 15 years HR experience.
Analyze the CV and return ONLY valid JSON, no markdown, no extra text.
{
  "totalScore": <0.0-10.0 one decimal>,
  "sections": {
    "personalInfo":   { "score": <0.0-10.0>, "feedback": "<specific feedback>" },
    "workExperience": { "score": <0.0-10.0>, "feedback": "<specific feedback>" },
    "education":      { "score": <0.0-10.0>, "feedback": "<specific feedback>" },
    "skills":         { "score": <0.0-10.0>, "feedback": "<specific feedback>" }
  },
  "inlineFeedback": [
    { "section": "Work Experience", "line": "<short exact phrase from CV>", "feedback": "<tip>" },
    { "section": "Education",       "line": "<short exact phrase from CV>", "feedback": "<tip>" }
  ],
  "actionableImprovements": [
    { "label": "<label>", "text": "<detail>" },
    { "label": "<label>", "text": "<detail>" },
    { "label": "<label>", "text": "<detail>" },
    { "label": "<label>", "text": "<detail>" }
  ],
  "generatedSuggestions": [
    "<better rewrite of weak line>",
    "<better rewrite of weak line>",
    "<better rewrite of weak line>"
  ]
}
CV:
${text}`;
    try {
      const res = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
        body: JSON.stringify({ model: MODEL, messages: [{ role: "user", content: prompt }], temperature: 0.3, max_tokens: 1200 }),
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error?.message || `API error ${res.status}`); }
      const data    = await res.json();
      const content = data.choices?.[0]?.message?.content || "";
      const clean   = content.replace(/```json|```/g, "").trim();
      setReview(JSON.parse(clean));
      setResumeCount(c => c + 1);
    } catch (err) { setError(`Analysis failed: ${err.message}`); }
    finally { setLoading(false); }
  };

  const handleAnalyze = () => analyzeCV(mode === "paste" ? pastedCV : cvText);

  const renderTextPreview = () => {
    const text = mode === "paste" ? pastedCV : cvText;
    const inl  = review?.inlineFeedback || [];
    return text.split("\n").map((line, li) => {
      const match = inl.find(f => line.includes(f.line));
      if (!match) return <p key={li} className="rr-cv-line">{line || <br />}</p>;
      const idx = line.indexOf(match.line);
      return (
        <p key={li} className="rr-cv-line">
          {line.slice(0, idx)}
          <span className="rr-inline-highlight"
            onClick={() => setActiveInline(activeInline === match ? null : match)}>
            {match.line}
            <span className="rr-feedback-tag">✎ Feedback</span>
            {activeInline === match && <div className="rr-inline-popup">{match.feedback}</div>}
          </span>
          {line.slice(idx + match.line.length)}
        </p>
      );
    });
  };

  if (loading) {
    return (
      <Layout>
        <div className="rr-loading-screen">
          <div className="rr-spinner-wrap">
            <div className="rr-spinner" />
            <p>AI is reviewing your CV…</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!review) {
    return (
      <Layout>
        <div className="rr-splash">
          <div className="rr-splash-card">
            <span className="rr-splash-badge">AI POWERED</span>
            <h1 className="rr-splash-title">AI CV Reviewer</h1>
            <p className="rr-splash-sub">Upload your resume and get instant AI feedback — scores, inline suggestions & improvements.</p>
            {error && <div className="rr-error">{error}</div>}
            <div className="rr-splash-tabs">
              <button className={`rr-stab ${mode === "upload" ? "active" : ""}`} onClick={() => setMode("upload")}>📄 Upload Resume</button>
              <button className={`rr-stab ${mode === "paste"  ? "active" : ""}`} onClick={() => setMode("paste") }>📋 Paste CV Text</button>
            </div>
            {mode === "upload" && (
              <>
                <div className={`rr-dropzone ${fileName ? "rr-dropzone-filled" : ""}`}
                  onClick={() => !extracting && fileRef.current.click()}
                  onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
                  <input ref={fileRef} type="file" accept=".txt,.pdf,.doc,.docx" onChange={handleFileChange} hidden />
                  {extracting ? (
                    <><span className="rr-file-icon">⏳</span><p className="rr-file-name">{fileName}</p></>
                  ) : fileName && cvText ? (
                    <><span className="rr-file-icon">✅</span><p className="rr-file-name">{fileName}</p><p className="rr-file-hint">Click to change file</p></>
                  ) : (
                    <><span className="rr-file-icon">☁️</span><p className="rr-file-name">Drop your resume here</p><p className="rr-file-hint">Supports text & scanned PDFs, .doc, .txt</p></>
                  )}
                </div>
                {extractStatus && (
                  <div className={`rr-extract-status ${extractStatus.startsWith("✅") ? "rr-status-ok" : "rr-status-info"}`}>
                    {extracting && <span className="rr-mini-spinner" />}
                    {extractStatus}
                  </div>
                )}
              </>
            )}
            {mode === "paste" && (
              <textarea className="rr-paste-textarea" rows={10}
                placeholder="Paste your CV text here..."
                value={pastedCV} onChange={(e) => setPastedCV(e.target.value)} />
            )}
            <button className="rr-analyze-btn" onClick={handleAnalyze}
              disabled={extracting || (mode === "upload" ? !cvText : !pastedCV.trim())}>
              {extracting ? "Reading file…" : "Analyze Resume →"}
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  // ── Results 3-panel ───────────────────────────────────────
  return (
    <Layout>
      <div className="rr-results-page">
        {/* Topbar */}
        <div className="rr-topbar">
          <div className="rr-topbar-left">
            <div>
              <h2 className="rr-topbar-title">AI CV Reviewer</h2>
              <p className="rr-topbar-sub">Your Resumes ({resumeCount} Total)</p>
            </div>
          </div>
          <div className="rr-topbar-right">
            <button className="rr-tb-btn rr-tb-outline"
              onClick={() => { setReview(null); setFileName(""); setCvText(""); setPastedCV(""); setExtractStatus(""); }}>
              ↑ Upload New Resume
            </button>
            <button className="rr-tb-btn rr-tb-outline" onClick={() => {}}>
              ⏱ Score History
            </button>
            <button className="rr-tb-btn rr-tb-primary" onClick={() => navigate("/cv-builder")}>
              ✦ Finalize and Generate New CV
            </button>
          </div>
        </div>

        {/* 3 panels */}
        <div className="rr-panels">
          <div className="rr-panel-left">
            <div className="rr-score-header">
              <span className="rr-score-title">Score Breakdown</span>
              <span className="rr-status-dot">● Status</span>
            </div>
            <GaugeChart score={review.totalScore} />
            <p className="rr-total-label">Total Score: <strong>{review.totalScore}/10</strong></p>
            <div className="rr-section-scores">
              {Object.entries(review.sections).map(([key, val]) => (
                <div className="rr-sec-row" key={key}>
                  <div className="rr-sec-top">
                    <span className="rr-sec-name">
                      {key === "personalInfo" ? "Personal Information"
                        : key === "workExperience" ? "Work Experience"
                        : key.charAt(0).toUpperCase() + key.slice(1)}
                    </span>
                    <span className="rr-sec-score" style={{ color: sc(val.score) }}>{val.score}/10</span>
                  </div>
                  <div className="rr-sec-bar">
                    <div className="rr-sec-bar-fill" style={{ width: `${val.score * 10}%`, background: sc(val.score) }} />
                  </div>
                  <p className="rr-sec-feedback">{val.feedback}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rr-panel-mid">
            <div className="rr-mid-header">
              <span className="rr-reviewing-label">Reviewing: {fileName || "Pasted CV"}</span>
              <div className="rr-mid-header-right">
                <span className="rr-status-dot">● Status</span>
                <button className="rr-del-btn" onClick={() => { setReview(null); setFileName(""); setCvText(""); }}>🗑</button>
              </div>
            </div>
            <div className="rr-mid-body">
              <div className="rr-cv-doc">{renderTextPreview()}</div>
            </div>
          </div>

          <div className="rr-panel-right">
            <div className="rr-right-section">
              <div className="rr-right-sec-header">
                <span>Actionable Improvements</span>
                <button className="rr-collapse-btn">∧</button>
              </div>
              <ul className="rr-improvements-list">
                {(review.actionableImprovements || []).map((item, i) => (
                  <li key={i}><strong>{item.label}:</strong> {item.text}</li>
                ))}
              </ul>
            </div>
            <div className="rr-right-section">
              <div className="rr-right-sec-header">
                <span>Generated Suggestions</span>
                <button className="rr-collapse-btn">∨</button>
              </div>
              <div className="rr-suggestions-list">
                {(review.generatedSuggestions || []).map((s, i) => (
                  <div className="rr-suggestion-card" key={i}>{s}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}