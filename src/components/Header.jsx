import React from "react";
export default function Header({ dark, handleToggle }) {
  return (
    <header>
      <div className="nav">
        <a className="brand" href="#vote">
          <span className="ball" aria-hidden="true" />
          Starter Select
        </a>
        <nav>
          <a href="#vote">Vote</a>
          <a href="#results">Results</a>
          <button className="theme" onClick={handleToggle} aria-pressed={dark}>
            {dark ? "☀ Light" : "☾ Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}
