import Icon from './Icon.jsx';

export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state">
      {icon ? (
        <div className="empty-state-icon">
          <Icon name={icon} size={18} />
        </div>
      ) : null}
      <h3 className="empty-state-title">{title}</h3>
      {description ? <p className="empty-state-desc">{description}</p> : null}
      {action ? <div className="empty-state-action">{action}</div> : null}
    </div>
  );
}
