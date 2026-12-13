import { useEffect } from "react";

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export default function useStackParallax(deckRef) {
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    const cards = Array.from(deck.querySelectorAll(".index-card"));
    const surfaces = cards.map((c) => c.querySelector(".card-surface"));
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let ticking = false;

    let markers = [];
    let snapPoints = []; // sorted scroll offsets where the page may come to rest
    const setMarkers = (positions) => {
      while (markers.length < positions.length) {
        const m = document.createElement("div");
        m.className = "snap-marker";
        m.setAttribute("aria-hidden", "true");
        deck.appendChild(m);
        markers.push(m);
      }
      while (markers.length > positions.length) markers.pop().remove();
      positions.forEach((y, i) => {
        markers[i].style.top = `${y}px`;
      });
    };

    // const syncTops = () => {
    //   const vh = window.innerHeight;
    //   const positions = [];
    //   let offset = 0;
    //   cards.forEach((card) => {
    //     const h = card.offsetHeight;
    //     card.style.top = `${Math.min(0, vh - h)}px`;

    //     positions.push(offset); // the card's top
    //     const extra = h - vh; // how far a tall card scrolls before it sticks
    //     if (extra > 1) {
    //       const steps = Math.ceil(extra / (vh * 0.9));
    //       for (let k = 1; k <= steps; k++)
    //         positions.push(offset + (extra * k) / steps);
    //     }
    //     offset += h;
    //   });
    //   snapPoints = positions;
    //   setMarkers(positions);
    // };

    const syncTops = () => {
      const vh = window.innerHeight;
      const positions = [];
      let offset = 0;
      cards.forEach((card) => {
        const h = card.offsetHeight;
        card.style.top = `${Math.min(0, vh - h)}px`;
        positions.push(offset); // ONLY card top — no extra snap points
        offset += h;
      });
      snapPoints = positions;
      setMarkers(positions);
    };

    const update = () => {
      ticking = false;
      if (reduced) return;
      const vh = window.innerHeight || 1;

      for (let i = 0; i < cards.length - 1; i++) {
        const surface = surfaces[i];
        const nextTop = cards[i + 1].getBoundingClientRect().top;
        const overlap = clamp((vh - nextTop) / vh, 0, 1);

        if (overlap > 0.001) {
          surface.style.transform = `translate3d(0, ${(-overlap * 28).toFixed(2)}px, 0) scale(${(1 - overlap * 0.055).toFixed(4)})`;
          surface.style.filter = `blur(${(overlap * 9).toFixed(2)}px)`;
          surface.style.opacity = (1 - overlap * 0.42).toFixed(3);
        } else {
          surface.style.transform = "";
          surface.style.filter = "";
          surface.style.opacity = "";
        }
      }
    };

    const request = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const relayout = () => {
      syncTops();
      request();
    };

    let busy = false;
    let busyAt = 0;
    let lastWheel = 0;
    const onWheel = (e) => {
      if (e.ctrlKey || e.defaultPrevented) return; // pinch-zoom etc.
      if (document.body.classList.contains("is-locked")) return; // intro screens
      if (e.target.closest?.("textarea, input, select")) return; // let forms scroll
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // sideways gesture

      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;

      // if (busy) {
      //   if (now - busyAt > 650 && gap > 120) busy = false;
      //   else {
      //     e.preventDefault();
      //     return;
      //   }
      // }

      if (busy) {
        if (now - busyAt > 300 && gap > 80) busy = false;
        else {
          e.preventDefault();
          return;
        }
      }

      const dir = Math.sign(e.deltaY);
      if (!dir) return;
      const y = window.scrollY;
      const target =
        dir > 0
          ? snapPoints.find((p) => p > y + 2)
          : [...snapPoints].reverse().find((p) => p < y - 2);
      if (target === undefined) return; // already at the first/last point

      e.preventDefault();
      busy = true;
      busyAt = now;
      window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
    };

    relayout();
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", relayout);
    window.addEventListener("load", relayout);
    document.fonts?.ready.then(relayout);

    const ro = "ResizeObserver" in window ? new ResizeObserver(relayout) : null;
    cards.forEach((c) => ro?.observe(c));

    return () => {
      markers.forEach((m) => m.remove());
      window.removeEventListener("wheel", onWheel);
      ro?.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", relayout);
      window.removeEventListener("load", relayout);
    };
  }, [deckRef]);
}
