export default function SectionHeader({ id, title, description, action }) {
  return (
    <div className="section-header">
      <div>
        <h2 id={id} className="section-header-title">{title}</h2>
        {description ? <p className="section-header-desc">{description}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
