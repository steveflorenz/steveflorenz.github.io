import IndexCard from "./IndexCard";
import { hero } from "../data/content";
import { scrollToCard } from "../utils/scroll";

export default function Hero() {
  return (
    <IndexCard id="hero" nav="hero" surfaceClassName="hero-surface">
      <div className="hero-main">
        <p className="hero-kicker">{hero.kicker}</p>
        <h1 className="hero-title">{hero.title}</h1>
        <p className="hero-subtitle">{hero.subtitle}</p>
      </div>

      <div className="hero-footer-bar">
        <div className="discipline-tags" aria-label="Core disciplines">
          {hero.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <a
          href={`#${hero.cue.target}`}
          className="scroll-cue"
          onClick={(e) => {
            e.preventDefault();
            scrollToCard(hero.cue.target);
          }}
        >
          <span>{hero.cue.label}</span>
          <span aria-hidden="true">↓↓</span>
        </a>
      </div>
    </IndexCard>
  );
}
