// Every field except `name` is optional.
export default function ProjectItem({ item, index, id, isOpen, onToggle }) {
  const { name, badge, year, desc, details = [], tags = [], href } = item;

  return (
    <div className={`accordion-item ${isOpen ? "is-open" : ""}`}>
      <h3 className="accordion-heading">
        <button
          type="button"
          className="accordion-trigger"
          id={`${id}-btn`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
        >
          <span className="accordion-title">
            {String(index + 1).padStart(2, "0")} – {name}
          </span>
          {badge && <span className="pill-badge accordion-badge">{badge}</span>}
          <span className="accordion-icon" aria-hidden="true">+</span>
        </button>
      </h3>

      <div
        className="accordion-panel"
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
      >
        <div className="accordion-panel-inner">
          <div className="accordion-body">
            {year && <span className="project-year">{year}</span>}
            {desc && <p className="project-desc">{desc}</p>}

            {details.length > 0 && (
              <div className="project-meta-grid">
                {details.map((d) => (
                  <div key={d.title}>
                    <h4 className="meta-block-title">{d.title}</h4>
                    <p className="meta-block-text">{d.text}</p>
                  </div>
                ))}
              </div>
            )}

            {tags.length > 0 && (
              <div className="project-tags-row">
                {tags.map((tag) => (
                  <span className="pill-badge" key={tag}>{tag}</span>
                ))}
              </div>
            )}

            {href && (
              <a className="project-link" href={href} target="_blank" rel="noopener noreferrer">
                View project →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
