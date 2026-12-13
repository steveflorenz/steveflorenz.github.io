export default function Loader({ progress, hidden }) {
  return (
    <div
      className={`overlay-screen loading-screen ${hidden ? "is-hidden" : ""}`}
      role="status"
      aria-live="off"
      aria-hidden={hidden}
    >
      <div className="loader-inner">
        <div className="loader-label-row">
          <span>loading...</span>
          <span>{String(progress).padStart(2, "0")}%</span>
        </div>
        <div className="loader-track">
          <div className="loader-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
