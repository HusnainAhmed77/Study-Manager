'use client';

import React, { useEffect, useState } from 'react';
import { MOOD_OPTIONS, MoodOption } from '@/types';

const MUSIC_PLATFORMS = [
  { id: 'spotify', name: 'Spotify', url: 'https://open.spotify.com/search/' },
  { id: 'youtube', name: 'YouTube Music', url: 'https://music.youtube.com/search?q=' },
  { id: 'soundcloud', name: 'SoundCloud', url: 'https://soundcloud.com/search?q=' },
] as const;

type PlatformId = (typeof MUSIC_PLATFORMS)[number]['id'];

const PLATFORM_STORAGE_KEY = 'study-manager-music-platform';

const MOOD_MUSIC_MAP: Record<string, { title: string; artist: string }[]> = {
  focused: [
    { title: 'Unmei no Overture', artist: 'Dragon Ball GT' },
    { title: 'Freezer ni Narenai', artist: 'Dragon Ball Z' },
    { title: 'Limit-breaker', artist: 'My Hero Academia' },
    { title: 'Merry-Go-Round', artist: 'Haikyuu' },
    { title: 'Silky', artist: 'Takt Op. Destiny' },
  ],
  stressed: [
    { title: 'Gurenge', artist: 'Demon Slayer' },
    { title: 'Kamado Tanjirou no Uta', artist: 'Demon Slayer' },
    { title: 'Hikari Are', artist: 'Your Name' },
    { title: 'Zenzenzense', artist: 'Your Name' },
    { title: 'Nandemonaiya', artist: 'Your Name' },
  ],
  tired: [
    { title: 'Koi Kaze no Naku', artist: 'Spy x Family' },
    { title: 'Sukiyaki', artist: 'Demon Slayer Season 2' },
    { title: 'Idol', artist: 'Oshi no Ko' },
    { title: 'MIX', artist: 'One Piece Film Red' },
    { title: 'Bling-Bang-A-Bang', artist: 'One Piece Film Red' },
  ],
  motivated: [
    { title: 'BUTTER', artist: 'BTS' },
    { title: 'DYNAMITE', artist: 'BTS' },
    { title: 'How You Like That', artist: 'BLACKPINK' },
    { title: 'DDU-DU DDU-DU', artist: 'BLACKPINK' },
    { title: 'Gods', artist: 'League of Legends x anime' },
  ],
};

const MOOD_ICONS: Record<string, React.ReactNode> = {
  focused: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="6"></circle>
      <circle cx="12" cy="12" r="2"></circle>
    </svg>
  ),
  stressed: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"></path>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
      <line x1="9" y1="9" x2="9.01" y2="9"></line>
      <line x1="15" y1="9" x2="15.01" y2="9"></line>
    </svg>
  ),
  tired: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
      <line x1="12" y1="12" x2="12" y2="12.01"></line>
    </svg>
  ),
  motivated: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  ),
};

const Icons = {
  music: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18V5l12-2v13"></path>
      <circle cx="6" cy="18" r="3"></circle>
      <circle cx="18" cy="16" r="3"></circle>
    </svg>
  ),
  play: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
  ),
};

export default function MusicPage() {
  const [selectedMood, setSelectedMood] = useState<MoodOption | null>(null);
  const [platform, setPlatform] = useState<PlatformId>('spotify');

  useEffect(() => {
    const saved = localStorage.getItem(PLATFORM_STORAGE_KEY);
    if (saved && MUSIC_PLATFORMS.some(p => p.id === saved)) {
      // Reading the saved choice once on mount is the intended sync step.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlatform(saved as PlatformId);
    }
  }, []);

  const handlePlatformChange = (value: PlatformId) => {
    setPlatform(value);
    localStorage.setItem(PLATFORM_STORAGE_KEY, value);
  };

  const getSuggestions = () => {
    if (!selectedMood) return [];
    return MOOD_MUSIC_MAP[selectedMood.id] || [];
  };

  const activePlatform = MUSIC_PLATFORMS.find(p => p.id === platform) ?? MUSIC_PLATFORMS[0];

  const openTrack = (title: string, artist: string) => {
    const query = encodeURIComponent(`${title} ${artist}`);
    window.open(`${activePlatform.url}${query}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Study music</h1>
          <p className="page-subtitle">Pick a mood and open a track in your music app.</p>
        </div>
      </div>

      <div className="music-toolbar">
        <h2 className="subheading m-0">How are you feeling today?</h2>
        <div className="music-open-in">
          <label htmlFor="music-platform" className="form-label mb-0">
            Open in
          </label>
          <select
            id="music-platform"
            className="form-select"
            value={platform}
            onChange={e => handlePlatformChange(e.target.value as PlatformId)}
          >
            {MUSIC_PLATFORMS.map(p => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row g-3 mb-4" data-tour="mood-grid">
        {MOOD_OPTIONS.map(mood => {
          const isSelected = selectedMood?.id === mood.id;
          return (
            <div key={mood.id} className="col-6 col-lg-3">
              <button
                type="button"
                className={`mood-card ${isSelected ? 'selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedMood(mood)}
              >
                <span className="mood-icon">{MOOD_ICONS[mood.id]}</span>
                <span className="mood-label">{mood.label}</span>
                <span className="mood-description">{mood.description}</span>
              </button>
            </div>
          );
        })}
      </div>

      {selectedMood && (
        <section className="content-card">
          <div className="card-header">
            <span className="d-flex align-items-center gap-2">
              <span className="icon-muted">{Icons.music}</span>
              Music for {selectedMood.label.toLowerCase()} mood
            </span>
            <span className="card-meta">{getSuggestions().length} tracks</span>
          </div>
          <div className="card-body">
            {getSuggestions().map((suggestion, index) => (
              <div key={`${suggestion.title}-${suggestion.artist}`} className="music-suggestion">
                <div className="d-flex align-items-center gap-3 music-info">
                  <span className="music-number">{index + 1}</span>
                  <div>
                    <div className="suggestion-title">{suggestion.title}</div>
                    <div className="completion-meta">{suggestion.artist}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => openTrack(suggestion.title, suggestion.artist)}
                  aria-label={`Play ${suggestion.title} by ${suggestion.artist} on ${activePlatform.name}`}
                >
                  {Icons.play}
                  Play
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
