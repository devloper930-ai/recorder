import IconButton from './IconButton.jsx';

export default function AppHeader({
  title,
  subtitle,
  action,
  isMaximized,
  desktopAvailable,
  onMinimize,
  onToggleMaximize,
  onClose,
}) {
  const handleDoubleClick = () => {
    if (desktopAvailable && onToggleMaximize) {
      onToggleMaximize();
    }
  };

  return (
    <header className="app-header" onDoubleClick={handleDoubleClick}>
      <div className="app-header-title-group">
        <h1 className="app-header-title">{title}</h1>
        {subtitle ? <span className="app-header-subtitle">{subtitle}</span> : null}
      </div>

      <div className="app-header-right" onDoubleClick={(e) => e.stopPropagation()}>
        {action ? <div className="app-header-actions">{action}</div> : null}

        <div className="window-controls" role="group" aria-label="Window controls">
          <IconButton
            icon="minimize"
            label="Minimize window"
            isWindowControl
            disabled={!desktopAvailable}
            onClick={onMinimize}
            iconSize={14}
          />
          <IconButton
            icon={isMaximized ? 'restore' : 'maximize'}
            label={isMaximized ? 'Restore window' : 'Maximize window'}
            isWindowControl
            disabled={!desktopAvailable}
            onClick={onToggleMaximize}
            iconSize={13}
          />
          <IconButton
            icon="close"
            label="Close window"
            variant="danger"
            isWindowControl
            disabled={!desktopAvailable}
            onClick={onClose}
            iconSize={14}
          />
        </div>
      </div>
    </header>
  );
}
