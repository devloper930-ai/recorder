import { useState } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';
import IconButton from '../components/IconButton.jsx';
import PageContainer from '../components/PageContainer.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { PAGES } from '../config/navigation.js';

export default function RecordingsPage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim();

  return (
    <PageContainer>
      <section aria-label="Recording library controls">
        <SectionHeader
          title="Recording Library"
          description="Local screen recordings stored on this computer."
          action={
            <PrimaryButton
              size="sm"
              icon="record"
              onClick={() => onNavigate(PAGES.RECORDING_SETUP)}
            >
              New Recording
            </PrimaryButton>
          }
        />

        <div className="toolbar-row section-body">
          <div className="search-field">
            <span className="search-field-icon">
              <Icon name="search" size={14} />
            </span>
            <input
              type="text"
              className="search-input"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search recordings (placeholder for Phase 2)"
              aria-label="Search recordings"
            />
            {searchQuery ? (
              <IconButton
                icon="x"
                label="Clear search"
                className="search-clear-btn"
                iconSize={13}
                onClick={() => setSearchQuery('')}
              />
            ) : null}
          </div>

          <span className="toolbar-note tabular-nums">0 recordings</span>
        </div>
      </section>

      <EmptyState
        icon="film"
        title={trimmedQuery ? `No recordings match "${trimmedQuery}"` : 'Your recording library is empty'}
        description={
          trimmedQuery
            ? 'Search filtering is wired for local clips, and recordings will be indexed here once capture is added in Phase 2.'
            : 'Captured videos will be listed here with duration, resolution, and quick playback controls.'
        }
        action={
          trimmedQuery ? (
            <PrimaryButton size="sm" onClick={() => setSearchQuery('')}>
              Clear Search
            </PrimaryButton>
          ) : (
            <PrimaryButton
              icon="record"
              onClick={() => onNavigate(PAGES.RECORDING_SETUP)}
            >
              Go to Recording Setup
            </PrimaryButton>
          )
        }
      />
    </PageContainer>
  );
}
