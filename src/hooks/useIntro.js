import { useCallback, useEffect, useState } from "react";

const MIN_LOAD = 1600; // the loader never finishes sooner than this (ms)
const WELCOME_DELAY = 500; // pause after the loader hides so its fade can finish
const GRACE = 900; // ignore scroll/touch right after the welcome lands
const AUTO_ADVANCE = 3200; // the welcome stays this long, then enters on its own

// Intro sequence: loading -> welcome -> main
//   progress       0–100 for the loader
//   welcomeActive  true once the welcome content may animate in
//   enter()        leave the welcome (click, key, scroll, touch, or the timer)
export default function useIntro() {
  const [phase, setPhase] = useState("loading");
  const [progress, setProgress] = useState(0);
  const [welcomeActive, setWelcomeActive] = useState(false);

  const enter = useCallback(() => {
    setPhase((p) => (p === "welcome" ? "main" : p));
  }, []);

  // 1) Loader counter: eases toward 100, holds at 90 until the window has loaded
  useEffect(() => {
    if (phase !== "loading") return;

    const start = performance.now();
    let loaded = document.readyState === "complete";
    const onLoad = () => { loaded = true; };
    window.addEventListener("load", onLoad);

    let shown = 0;
    let raf = 0;
    let timeout = 0;

    const tick = () => {
      const t = Math.min((performance.now() - start) / MIN_LOAD, 1);
      const target = loaded ? t * 100 : Math.min(t * 100, 90);
      shown += (target - shown) * 0.12;
      const value = t >= 1 && loaded ? 100 : Math.min(99, Math.round(shown));
      setProgress(value);

      if (value >= 100) {
        timeout = setTimeout(() => setPhase("welcome"), 300);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      window.removeEventListener("load", onLoad);
    };
  }, [phase]);

  // 2) Welcome: land, then allow scroll/touch/keys to dismiss, else auto-advance
  useEffect(() => {
    if (phase !== "welcome") return;

    const timers = [];
    const cleanups = [];

    timers.push(setTimeout(() => setWelcomeActive(true), WELCOME_DELAY));

    timers.push(
      setTimeout(() => {
        const onKey = (e) => {
          if (["ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) enter();
        };
        window.addEventListener("wheel", enter, { passive: true });
        window.addEventListener("touchmove", enter, { passive: true });
        window.addEventListener("keydown", onKey);
        cleanups.push(() => {
          window.removeEventListener("wheel", enter);
          window.removeEventListener("touchmove", enter);
          window.removeEventListener("keydown", onKey);
        });
      }, WELCOME_DELAY + GRACE)
    );

    timers.push(setTimeout(enter, WELCOME_DELAY + AUTO_ADVANCE));

    return () => {
      timers.forEach(clearTimeout);
      cleanups.forEach((fn) => fn());
    };
  }, [phase, enter]);

  // 3) Lock scrolling until we are in the main view, and start at the top
  useEffect(() => {
    document.body.classList.toggle("is-locked", phase !== "main");
    if (phase === "main") window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [phase]);

  return { phase, progress, welcomeActive, enter };
}
