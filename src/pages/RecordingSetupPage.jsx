import Icon from '../components/Icon.jsx';
import PageContainer from '../components/PageContainer.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import SecondaryButton from '../components/SecondaryButton.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SettingsRow from '../components/SettingsRow.jsx';
import { PAGES } from '../config/navigation.js';

const SETUP_SECTIONS = [
  {
    id: 'screen',
    title: 'Screen',
    icon: 'monitor',
    status: 'Phase 1 Placeholder',
    description:
      'Display, monitor, or application window capture source selection will appear here.',
    rows: [
      {
        label: 'Capture Target',
        description: 'Full screen or single window selection',
        value: 'Not configured',
      },
      {
        label: 'System Audio',
        description: 'Windows loopback audio capture',
        value: 'Pending Phase 2',
      },
    ],
  },
  {
    id: 'camera',
    title: 'Camera',
    icon: 'camera',
    status: 'Phase 1 Placeholder',
    description:
      'Optional webcam overlay device and preview framing will be configured here.',
    rows: [
      {
        label: 'Camera Device',
        description: 'Local video input device',
        value: 'Not selected',
      },
      {
        label: 'Overlay Layout',
        description: 'Corner frame position and visibility',
        value: 'Pending Phase 2',
      },
    ],
  },
  {
    id: 'microphone',
    title: 'Microphone',
    icon: 'mic',
    status: 'Phase 1 Placeholder',
    description:
      'Voice input device selection and input gain meter will be configured here.',
    rows: [
      {
        label: 'Input Device',
        description: 'Default Windows microphone device',
        value: 'Not selected',
      },
      {
        label: 'Input Monitoring',
        description: 'Live level meter before capture',
        value: 'Pending Phase 2',
      },
    ],
  },
  {
    id: 'recording-settings',
    title: 'Recording Settings',
    icon: 'sliders',
    status: 'Phase 1 Placeholder',
    description:
      'Encoder quality, frame rate, and local output container preferences.',
    rows: [
      {
        label: 'Frame Rate & Format',
        description: 'Target FPS and local video container',
        value: 'Pending Phase 2',
      },
      {
        label: 'Countdown Timer',
        description: 'Pre-capture delay before recording starts',
        value: 'Pending Phase 2',
      },
    ],
  },
];

export default function RecordingSetupPage({ onNavigate }) {
  return (
    <PageContainer>
      <section aria-label="Recording setup overview">
        <SectionHeader
          title="Recording Setup"
          description="Initial setup layout for Phase 1. Capture engines and device enumeration will be wired in Phase 2."
          action={
            <div className="setup-actions">
              <SecondaryButton
                size="sm"
                onClick={() => onNavigate(PAGES.DASHBOARD)}
              >
                Back to Dashboard
              </SecondaryButton>
              <PrimaryButton
                size="sm"
                icon="record"
                disabled
                title="Recording capture is not implemented in Phase 1"
              >
                Start Recording (Phase 2)
              </PrimaryButton>
            </div>
          }
        />
      </section>

      <section className="setup-grid" aria-label="Capture configuration placeholders">
        {SETUP_SECTIONS.map((section) => (
          <div key={section.id} className="setup-section">
            <div className="setup-section-head">
              <div className="setup-section-title-group">
                <span className="setup-section-icon">
                  <Icon name={section.icon} size={15} />
                </span>
                <h3 className="setup-section-title">{section.title}</h3>
              </div>
              <span className="setup-section-tag">{section.status}</span>
            </div>

            <div className="setup-section-body">
              <p className="placeholder-note">{section.description}</p>
            </div>

            <div>
              {section.rows.map((row) => (
                <SettingsRow
                  key={row.label}
                  label={row.label}
                  description={row.description}
                  control={<span className="value-readout">{row.value}</span>}
                />
              ))}
            </div>
          </div>
        ))}
      </section>
    </PageContainer>
  );
}
