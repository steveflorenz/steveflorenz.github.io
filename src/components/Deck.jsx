import { useRef } from "react";
import useStackParallax from "../hooks/useStackParallax";

export default function Deck({ children }) {
  const ref = useRef(null);
  useStackParallax(ref);
  return (
    <main ref={ref} id="top" className="cards-deck">
      {children}
    </main>
  );
}
