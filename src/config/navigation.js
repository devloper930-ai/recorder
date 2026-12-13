export const PAGES = Object.freeze({
  DASHBOARD: 'dashboard',
  RECORDINGS: 'recordings',
  RECORDING_SETUP: 'recording-setup',
  SETTINGS: 'settings',
});

export const NAV_ITEMS = Object.freeze([
  {
    id: PAGES.DASHBOARD,
    label: 'Dashboard',
    subtitle: 'Workspace overview',
    icon: 'dashboard',
  },
  {
    id: PAGES.RECORDINGS,
    label: 'Recordings',
    subtitle: 'Local video library',
    icon: 'film',
  },
  {
    id: PAGES.RECORDING_SETUP,
    label: 'Recording Setup',
    subtitle: 'Source & audio configuration',
    icon: 'record',
  },
  {
    id: PAGES.SETTINGS,
    label: 'Settings',
    subtitle: 'Preferences & application info',
    icon: 'settings',
  },
]);
