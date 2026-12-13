import IndexCard from "./IndexCard";
import SectionHeader from "./SectionHeader";
import ProjectList from "./ProjectList";
import { work } from "../data/content";

// One card per group in content.js
export default function Work() {
  return work.groups.map((group) => (
    <IndexCard key={group.id} id={group.id} nav="work">
      <SectionHeader
        className="work-header"
        index={group.index}
        title={group.title}
        subcopy={group.subcopy}
      />
      <ProjectList items={group.items} label={group.title} />
    </IndexCard>
  ));
}
