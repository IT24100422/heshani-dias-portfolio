export default function Section({ id, label, children, className = '', backdrop = null }) {
  return (
    <section id={id} data-section className={`section section--${id} ${className}`} aria-labelledby={`${id}-title`}>
      {backdrop}
      <div className="section__meta">
        <span className="section__wordmark">HESHANI DIAS</span>
        <span className="section__meta-rule" />
        <span className="section__label">{label}</span>
      </div>
      <div className="section__inner">{children}</div>
    </section>
  );
}
