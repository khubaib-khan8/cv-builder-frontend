// src/components/Layout.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Layout.css";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const path     = location.pathname;

  const user = (() => {
    try { return JSON.parse(localStorage.getItem("cv_user")); }
    catch { return null; }
  })();

  const handleLogout = () => {
    localStorage.removeItem("cv_user");
    localStorage.removeItem("cv_token");
    navigate("/");
  };

  const links = [
    { label: "Home",            icon: "🏠", path: "/"              },
    { label: "Dashboard",       icon: "⊞",  path: "/dashboard"     },
    { label: "Resume Reviewer", icon: "📄", path: "/resume-review" },
    { label: "CV Builder",      icon: "✏",  path: "/cv-builder"    },
  ];

  return (
    <div className="layout-root">
      {/* Sidebar */}
      <aside className="layout-sidebar">
        {/* Brand */}
        <div className="sidebar-brand" onClick={() => navigate("/")}>
          <span className="sidebar-brand-mark">C</span>
          <span className="sidebar-brand-text">CVBuilder <sup className="sidebar-brand-ai">AI</sup></span>
        </div>

        {/* Nav links */}
        <nav className="sidebar-nav">
          {links.map((link) => (
            <button
              key={link.path}
              className={`sidebar-link ${path === link.path ? "active" : ""}`}
              onClick={() => navigate(link.path)}
            >
              <span className="sidebar-link-icon">{link.icon}</span>
              <span className="sidebar-link-label">{link.label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="sidebar-bottom">
          {user ? (
            <>
              <div className="sidebar-user">
                <span className="sidebar-user-avatar">
                  {user.username?.charAt(0).toUpperCase()}
                </span>
                <span className="sidebar-user-name">{user.username}</span>
              </div>
              <button className="sidebar-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <div className="sidebar-auth-btns">
              <button className="sidebar-login-btn"  onClick={() => navigate("/login")}>Login</button>
              <button className="sidebar-signup-btn" onClick={() => navigate("/signup")}>Signup</button>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="layout-main">
        {children}
      </main>
    </div>
  );
}