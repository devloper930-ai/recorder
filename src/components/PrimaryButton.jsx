import Icon from './Icon.jsx';

export default function PrimaryButton({
  children,
  icon,
  size = 'md',
  disabled = false,
  onClick,
  title,
  type = 'button',
}) {
  const sizeClass = size === 'sm' ? 'btn-sm' : '';
  return (
    <button
      type={type}
      className={`btn btn-primary ${sizeClass}`.trim()}
      disabled={disabled}
      onClick={onClick}
      title={title}
    >
      {icon ? <Icon name={icon} size={15} /> : null}
      <span>{children}</span>
    </button>
  );
}
