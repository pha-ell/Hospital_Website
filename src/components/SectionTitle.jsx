export default function SectionTitle({
  label,
  number = "01",
  title,
  children,
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow-rule">
        <span>// {label}</span>
        <span>[ {number} ]</span>
      </div>
      {title && (
        <div className="section-title-row">
          <h2>{title}</h2>
          {children && <div className="section-intro">{children}</div>}
        </div>
      )}
    </div>
  );
}
