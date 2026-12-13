import Icon from './Icon.jsx';

export default function NavigationItem({ label, icon, active, onClick }) {
  return (
    <button
      type="button"
      className={`nav-item ${active ? 'is-active' : ''}`.trim()}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
    >
      <span className="nav-item-icon">
        <Icon name={icon} size={16} />
      </span>
      <span>{label}</span>
    </button>
  );
}
