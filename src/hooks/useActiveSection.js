import { useEffect, useState } from "react";

// Which nav group is current: the last card whose top has passed 42% of the screen.
export default function useActiveSection(initial = "hero") {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll(".index-card"));
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      let key = initial;
      cards.forEach((card) => {
        if (card.getBoundingClientRect().top <= vh * 0.42) key = card.dataset.nav || key;
      });
      setActive(key); // React skips the render when the value is unchanged
    };

    const request = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [initial]);

  return active;
}
