import { useEffect, useState } from 'react';
import { APP_CONFIG } from '../../config/appConfig.js';
import PageContainer from '../components/PageContainer.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SettingsRow from '../components/SettingsRow.jsx';
import { getApplicationInfo } from '../utils/desktopBridge.js';

export default function SettingsPage() {
  const [appInfo, setAppInfo] = useState(null);

  useEffect(() => {
    let mounted = true;
    getApplicationInfo()
      .then((info) => {
        if (mounted) {
          setAppInfo(info);
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <PageContainer>
      <section aria-labelledby="settings-general-heading">
        <SectionHeader
          id="settings-general-heading"
          title="General"
          description="Desktop workspace defaults. Persistence and directory picking are scheduled for Phase 2."
        />
        <div className="surface-panel section-body">
          <SettingsRow
            label="Recordings Folder"
            description="Local directory where completed recordings will be saved (Phase 1 placeholder)."
            control={<span className="value-readout mono">%USERPROFILE%\Videos\FrameDock</span>}
          />
          <SettingsRow
            label="Window Behavior"
            description="Single-instance desktop window with resizable frame and custom titlebar."
            control={<span className="value-readout">Single Instance</span>}
          />
        </div>
      </section>

      <section aria-labelledby="settings-appearance-heading">
        <SectionHeader
          id="settings-appearance-heading"
          title="Appearance"
          description="FrameDock uses a dedicated dark desktop interface."
        />
        <div className="surface-panel section-body">
          <SettingsRow
            label="Theme Mode"
            description="Light themes are disabled to maintain consistent low-glare studio contrast."
            control={<span className="value-readout">Dark Only</span>}
          />
          <SettingsRow
            label="Color Palette"
            description="Graphite surfaces with warm neutral typography and muted olive accents."
            control={<span className="value-readout">{APP_CONFIG.theme.paletteName}</span>}
          />
          <SettingsRow
            label="Typography Stack"
            description="System UI font stack configured centrally for future licensed font replacement."
            control={<span className="value-readout">System UI Fallback</span>}
          />
        </div>
      </section>

      <section aria-labelledby="settings-app-info-heading">
        <SectionHeader
          id="settings-app-info-heading"
          title="Application Information"
          description="Desktop runtime configuration and Windows compatibility scope."
        />
        <div className="surface-panel section-body">
          <SettingsRow
            label="Application Name"
            description={APP_CONFIG.description}
            control={<span className="value-readout">{appInfo?.appName || APP_CONFIG.name}</span>}
          />
          <SettingsRow
            label="Runtime Platform"
            description="Reported from Electron main process when running inside desktop shell."
            control={
              <span className="value-readout mono">
                {appInfo ? `${appInfo.platform} (${appInfo.arch})` : 'Loading...'}
              </span>
            }
          />
          <SettingsRow
            label="Supported Windows Versions"
            description="Target desktop operating systems supported by the selected Electron baseline."
            control={
              <span className="value-readout">Windows 7, 8 / 8.1, 10, 11</span>
            }
          />
          <SettingsRow
            label="Legacy Windows Notes"
            description="Known constraints for Electron 22 on Windows 7 and Windows 8 / 8.1."
            control={null}
          />
          <div className="compat-list-wrap">
            <ul className="compat-list">
              {APP_CONFIG.compatibility.limitations.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="settings-version-heading">
        <SectionHeader
          id="settings-version-heading"
          title="Version Information"
          description="Exact component versions active in the current runtime."
        />
        <div className="surface-panel section-body">
          <SettingsRow
            label="FrameDock Version"
            control={
              <span className="value-readout mono">
                v{appInfo?.appVersion || APP_CONFIG.version}
              </span>
            }
          />
          <SettingsRow
            label="Electron"
            description="Pinned to 22.x for Windows 7 / 8 / 8.1 compatibility."
            control={
              <span className="value-readout mono">
                {appInfo?.electronVersion || '22.3.27'}
              </span>
            }
          />
          <SettingsRow
            label="Chromium Engine"
            control={
              <span className="value-readout mono">
                {appInfo?.chromeVersion || 'Loading...'}
              </span>
            }
          />
          <SettingsRow
            label="Node.js Runtime"
            control={
              <span className="value-readout mono">
                {appInfo?.nodeVersion || 'Loading...'}
              </span>
            }
          />
        </div>
      </section>
    </PageContainer>
  );
}
