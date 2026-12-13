import { Suspense, lazy, useMemo, useState } from 'react';
import AppHeader from './components/AppHeader.jsx';
import PageContainer from './components/PageContainer.jsx';
import Sidebar from './components/Sidebar.jsx';
import { NAV_ITEMS, PAGES } from './config/navigation.js';
import { useWindowState } from './hooks/useWindowState.js';
import DashboardPage from './pages/DashboardPage.jsx';

const RecordingsPage = lazy(() => import('./pages/RecordingsPage.jsx'));
const RecordingSetupPage = lazy(() => import('./pages/RecordingSetupPage.jsx'));
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'));

function PageFallback() {
  return (
    <PageContainer>
      <div className="toolbar-note">Loading view...</div>
    </PageContainer>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState(PAGES.DASHBOARD);
  const {
    desktopAvailable,
    isMaximized,
    minimize,
    toggleMaximize,
    close,
  } = useWindowState();

  const currentRoute = useMemo(
    () => NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0],
    [activePage]
  );

  const renderPage = () => {
    switch (activePage) {
      case PAGES.RECORDINGS:
        return <RecordingsPage onNavigate={setActivePage} />;
      case PAGES.RECORDING_SETUP:
        return <RecordingSetupPage onNavigate={setActivePage} />;
      case PAGES.SETTINGS:
        return <SettingsPage />;
      case PAGES.DASHBOARD:
      default:
        return <DashboardPage onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        navItems={NAV_ITEMS}
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <div className="workspace">
        <AppHeader
          title={currentRoute.label}
          subtitle={currentRoute.subtitle}
          isMaximized={isMaximized}
          desktopAvailable={desktopAvailable}
          onMinimize={minimize}
          onToggleMaximize={toggleMaximize}
          onClose={close}
        />

        <Suspense fallback={<PageFallback />}>{renderPage()}</Suspense>
      </div>
    </div>
  );
}
