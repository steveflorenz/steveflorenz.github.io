export default function SectionHeader({ index, title, subcopy, className = "" }) {
  return (
    <div className={className}>
      <span className="section-index">{index}</span>
      <h2 className="section-heading">{title}</h2>
      {subcopy && <p className="section-subcopy">{subcopy}</p>}
    </div>
  );
}
