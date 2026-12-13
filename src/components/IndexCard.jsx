// One full-height card in the stack.
//   id      anchor / scroll target
//   nav     which bottom-nav item this card belongs to
//   surfaceClassName  extra class on the animated inner surface
export default function IndexCard({ id, nav, surfaceClassName = "", children }) {
  return (
    <section id={id} className="index-card" data-nav={nav}>
      <div className={`card-surface ${surfaceClassName}`.trim()}>{children}</div>
    </section>
  );
}
