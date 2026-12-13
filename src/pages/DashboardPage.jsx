import EmptyState from '../components/EmptyState.jsx';
import PageContainer from '../components/PageContainer.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import SecondaryButton from '../components/SecondaryButton.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { PAGES } from '../config/navigation.js';

export default function DashboardPage({ onNavigate }) {
  return (
    <PageContainer>
      <section className="welcome-panel" aria-labelledby="dashboard-welcome-title">
        <div>
          <h2 id="dashboard-welcome-title" className="welcome-title">
            Welcome to FrameDock
          </h2>
          <p className="welcome-copy">
            Prepare your display, camera, and microphone sources before capturing local
            screen recordings directly on Windows.
          </p>
        </div>

        <PrimaryButton
          icon="record"
          onClick={() => onNavigate(PAGES.RECORDING_SETUP)}
        >
          New Recording
        </PrimaryButton>
      </section>

      <section aria-labelledby="recent-recordings-heading">
        <SectionHeader
          id="recent-recordings-heading"
          title="Recent Recordings"
          description="Your latest captured clips will appear here once recording is enabled."
          action={
            <SecondaryButton
              size="sm"
              icon="film"
              onClick={() => onNavigate(PAGES.RECORDINGS)}
            >
              View Library
            </SecondaryButton>
          }
        />

        <div className="section-body">
          <EmptyState
            icon="film"
            title="No recordings yet"
            description="Your local workspace is empty. Open Recording Setup to inspect upcoming capture sections for Phase 2."
            action={
              <SecondaryButton
                icon="record"
                onClick={() => onNavigate(PAGES.RECORDING_SETUP)}
              >
                Open Recording Setup
              </SecondaryButton>
            }
          />
        </div>
      </section>
    </PageContainer>
  );
}
