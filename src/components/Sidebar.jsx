import { APP_CONFIG } from '../../config/appConfig.js';
import NavigationItem from './NavigationItem.jsx';

export default function Sidebar({ navItems, activePage, onNavigate }) {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <svg
          className="sidebar-brand-mark"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="4.5"
            width="19"
            height="13.5"
            rx="2"
            stroke="#d9d6ce"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="11.25" r="2.75" fill="#6f8258" />
          <path d="M8.5 20.5h7" stroke="#76756e" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        <span className="sidebar-brand-name">{APP_CONFIG.name}</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavigationItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            active={activePage === item.id}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </nav>

      <div className="sidebar-footer">
        <span>Desktop Build</span>
        <span className="tabular-nums">v{APP_CONFIG.version}</span>
      </div>
    </aside>
  );
}
