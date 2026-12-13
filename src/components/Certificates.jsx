import { useCallback, useEffect, useRef, useState } from "react";
import IndexCard from "./IndexCard";
import { certificatesData } from "../data/content";

const LOCK_MS = 420;
const MAX_PEEK = 3;
const MOBILE_BP = 768;
const mod = (n, m) => ((n % m) + m) % m;
const pad = (n) => String(n).padStart(2, "0");

function cardStyle(offset, total, isMobile) {
  const stepX = isMobile ? 22 : 34;

  if (offset < 0) {
    return {
      zIndex: total + 1,
      opacity: 0,
      pointerEvents: "none",
      filter: "blur(5px)",
      transform: "translate3d(-72px, 0, 90px) scale(1.02)",
    };
  }
  if (offset === 0) {
    return {
      zIndex: total,
      opacity: 1,
      pointerEvents: "auto",
      filter: "blur(0px)",
      transform: "translate3d(0, 0, 0) scale(1)",
    };
  }
  const depth = Math.min(offset, MAX_PEEK);
  const visible = offset <= MAX_PEEK;
  return {
    zIndex: total - offset,
    opacity: visible ? Math.max(1 - offset * 0.14, 0.45) : 0,
    pointerEvents: visible ? "auto" : "none",
    filter: `blur(${Math.min(offset * 0.85, 3)}px)`,
    transform: `translate3d(${depth * stepX}px, 0, ${-depth * 70}px) scale(${1 - depth * 0.036})`,
  };
}

export default function Certificates() {
  const items = certificatesData.items;
  const total = items.length;

  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const stageRef = useRef(null);
  const activeRef = useRef(0);
  const lockRef = useRef(false);
  const lockTimer = useRef(null);
  const touchStart = useRef({ x: 0, y: 0 });

  const goTo = useCallback(
    (i) => {
      const next = mod(i, total);
      activeRef.current = next;
      setActive(next);
    },
    [total],
  );

  const step = useCallback(
    (delta) => {
      if (total < 2 || lockRef.current) return;
      lockRef.current = true;
      goTo(activeRef.current + delta);
      lockTimer.current = setTimeout(() => (lockRef.current = false), LOCK_MS);
    },
    [goTo, total],
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= MOBILE_BP);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e) => {
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(d) < 16) return;
      e.preventDefault();
      step(d > 0 ? 1 : -1);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [step]);

  useEffect(() => () => clearTimeout(lockTimer.current), []);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      step(-1);
    }
  };

  const onTouchStart = (e) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e) => {
    const dx = touchStart.current.x - e.changedTouches[0].clientX;
    const dy = touchStart.current.y - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? 1 : -1);
  };

  return (
    <IndexCard
      id="certificates"
      nav="certificates"
      surfaceClassName="certificates-surface"
    >
      <span className="section-index">{certificatesData.index}</span>

      <div className="certificates-header">
        {/* <span className="certificates-kicker">{certificatesData.kicker}</span> */}
        <h2 className="certificates-title">{certificatesData.title}</h2>
        <p className="certificates-subcopy">{certificatesData.subtitle}</p>
      </div>

      <div
        ref={stageRef}
        className="cert-stage"
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Certificates"
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="cert-deck">
          {items.map((cert, idx) => {
            const offset = mod(idx - active + 1, total) - 1;
            const isFront = offset === 0;
            return (
              <article
                key={cert.id}
                className="cert-card"
                data-depth={offset}
                style={cardStyle(offset, total, isMobile)}
                aria-hidden={!isFront}
                onClick={(e) => {
                  if (e.target.closest("button, a")) return;
                  if (offset > 0) goTo(idx);
                }}
              >
                <div className="cert-card-top">
                  <div className="cert-tab-title-group">
                    <span className="cert-card-num">{pad(idx + 1)}</span>
                    <span className="cert-card-tab-title">{cert.title}</span>
                  </div>
                  <span className="cert-badge">{cert.issuer}</span>
                </div>

                <div className="cert-card-body">
                  <div className="cert-card-image">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                    />
                  </div>
                  <div className="cert-card-meta">
                    <span className="cert-card-issuer">{cert.issuer}</span>
                    <span className="cert-card-date">Issued {cert.date}</span>
                  </div>
                </div>

                <div className="cert-card-foot">
                  <div className="cert-tags">
                    {cert.tags.map((tag) => (
                      <span key={tag} className="cert-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-verify-btn"
                      tabIndex={isFront ? 0 : -1}
                    >
                      Verify
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <nav className="cert-nav" aria-label="Certificates navigation">
        <button
          className="cert-arrow"
          type="button"
          aria-label="Previous certificate"
          onClick={() => step(-1)}
        >
          ←
        </button>
        <div
          className="cert-dots"
          role="tablist"
          aria-label="Select certificate"
        >
          {items.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              role="tab"
              className={`cert-dot ${idx === active ? "is-active" : ""}`}
              aria-label={`Show certificate ${idx + 1}`}
              aria-selected={idx === active}
              onClick={() => goTo(idx)}
            />
          ))}
        </div>
        <button
          className="cert-arrow"
          type="button"
          aria-label="Next certificate"
          onClick={() => step(1)}
        >
          →
        </button>
        <span className="cert-counter" aria-live="polite">
          {pad(active + 1)} / {pad(total)}
        </span>
      </nav>
    </IndexCard>
  );
}
