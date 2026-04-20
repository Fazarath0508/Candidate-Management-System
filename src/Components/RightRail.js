import React from "react";

function RightRail() {
  return (
    <aside className="right-rail" aria-label="Quick actions">
      <button className="rail-add-btn" title="Add">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>

      <div className="rail-icons">
        <button className="rail-icon-plain" title="Documents">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
            <path d="M14 3v5h5" />
            <path d="M10 13h4M10 17h4" />
          </svg>
        </button>

        <button className="rail-icon-plain" title="History">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
            <path d="M14 3v5h5" />
            <path d="M12 12v3l2 1" />
          </svg>
        </button>

        <button className="rail-icon-plain" title="Folder">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          </svg>
        </button>

        <button className="rail-icon-plain drive" title="Google Drive">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M8.2 4.5h7.4l3.8 6.5H12z" fill="#34a853" />
            <path d="M4.4 11L8.2 4.5 12 11l-3.8 6.5z" fill="#fbbc04" />
            <path d="M12 11h7.4l-3.8 6.5H8.2z" fill="#4285f4" />
          </svg>
        </button>

        <button className="rail-icon-plain notion" title="Notion">
          <span className="rail-notion-box">N</span>
        </button>
      </div>

      <button className="rail-bottom-toggle" title="Collapse">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
    </aside>
  );
}

export default RightRail;
