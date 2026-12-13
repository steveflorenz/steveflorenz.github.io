import IndexCard from "./IndexCard";
import { about } from "../data/content";

export default function About() {
  return (
    <IndexCard id="about" nav="about">
      <span className="section-index">{about.index}</span>
      <div className="about-grid">
        <h2 className="about-headline">{about.headline}</h2>
        <div className="about-paragraphs">
          {about.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      </div>
    </IndexCard>
  );
}
