import React from "react";

function TopNav() {
  return (
    <header className="topnav">
      <div className="topnav-left">
        <div className="topnav-brand">
          <span className="brand-logo">
            {/* Tiimi logo – layered chevrons */}
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            tiimi
          </span>
          <span className="brand-sep">|</span>
          <span className="brand-page">Recruitment</span>
        </div>
      </div>
      <div className="topnav-center">
        <nav className="topnav-links" aria-label="Primary navigation">
          <button className="topnav-link">
            Jobs
            <span className="topnav-count dark">8</span>
          </button>
          <button className="topnav-link">
            Candidate
            <span className="topnav-count red">551</span>
          </button>
          <button className="topnav-link">Career Site</button>
        </nav>
      </div>

      <div className="topnav-right">
        {/* Add new */}
        <button className="topnav-btn yellow" title="Add new">+</button>

        {/* Search */}
        <button className="topnav-btn" title="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
        </button>

        {/* Notifications */}
        <button className="topnav-btn" title="Notifications">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
        </button>

        {/* User avatar */}
        <img
          className="topnav-avatar"
          src="https://i.pravatar.cc/150?img=11"
          alt="User avatar"
        />
      </div>
    </header>
  );
}

export default TopNav;
