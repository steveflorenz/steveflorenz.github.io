import { useEffect, useId, useState } from "react";
import ProjectItem from "./ProjectItem";
import useMediaQuery from "../hooks/useMediaQuery";

// Desktop: master–detail. The list sits on the left and the selected project's
//          details sit in a fixed column on the right, so the card never changes
//          height and nothing can overlap.
// Mobile:  a classic accordion (one open at a time, tap again to close).
export default function ProjectList({ items, label }) {
  const base = useId();
  const isDesktop = useMediaQuery("(min-width: 960px)");
  const [open, setOpen] = useState(() => (isDesktop ? 0 : null));

  // Entering desktop width: always have one project selected
  useEffect(() => {
    if (isDesktop && open === null) setOpen(0);
  }, [isDesktop, open]);

  const toggle = (i) => {
    if (isDesktop) setOpen(i);
    else setOpen(open === i ? null : i);
  };

  return (
    <div
      className="accordion-list"
      role="region"
      aria-label={label}
      style={{ "--rows": items.length }}
    >
      {items.map((item, i) => (
        <ProjectItem
          key={`${item.name}-${i}`}
          item={item}
          index={i}
          id={`${base}-${i}`}
          isOpen={open === i}
          onToggle={() => toggle(i)}
        />
      ))}
    </div>
  );
}
