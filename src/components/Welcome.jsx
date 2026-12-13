import { useState } from "react";
import { welcome } from "../data/content";
import { pick } from "../utils/pick";

export default function Welcome({ active, exiting, onEnter }) {
  // Lazy initializer: picked once per page load, stable across re-renders.
  const [greeting] = useState(() => pick(welcome.greetings));

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      onEnter();
    }
  };

  return (
    <div
      className={`overlay-screen welcome-screen ${active ? "is-active" : ""} ${exiting ? "is-exiting" : ""}`}
      role="button"
      tabIndex={active && !exiting ? 0 : -1}
      aria-label="Enter portfolio"
      aria-hidden={exiting}
      onClick={onEnter}
      onKeyDown={onKeyDown}
    >
      <div className="welcome-content">
        <span className="welcome-kicker">{welcome.kicker}</span>
        <h1 className="welcome-title">{greeting}</h1>
        <span className="welcome-hint">{welcome.hint}</span>
      </div>
    </div>
  );
}
