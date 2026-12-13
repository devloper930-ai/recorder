import Icon from './Icon.jsx';

export default function IconButton({
  icon,
  label,
  onClick,
  disabled = false,
  variant = 'default',
  isWindowControl = false,
  className = '',
  iconSize = 15,
}) {
  const classes = [
    'icon-btn',
    isWindowControl ? 'is-window-control' : '',
    variant === 'danger' ? 'is-danger' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
    >
      <Icon name={icon} size={iconSize} />
    </button>
  );
}
