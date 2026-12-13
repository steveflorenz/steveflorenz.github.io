import IndexCard from "./IndexCard";
import SectionHeader from "./SectionHeader";
import { skills } from "../data/content";

export default function Skills() {
  return skills.cards.map((card) => (
    <IndexCard key={card.id} id={card.id} nav="skills">
      <SectionHeader
        className="skills-header"
        index={card.index}
        title={card.title}
        subcopy={card.subtitle}
      />
      <div className="skills-grid">
        {card.columns.map((col) => (
          <div className="skill-column" key={col.title}>
            <h3 className="skill-cat-title">{col.title}</h3>
            <ul className="skill-list">
              {col.items.filter(Boolean).map((item, i) => (
                <li key={`${item}-${i}`}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </IndexCard>
  ));
}
