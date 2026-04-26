'use client';

import React, { useState } from 'react';
import { MOOD_OPTIONS, MoodOption } from '@/types';

const MUSIC_PLATFORMS = [
  { name: 'Spotify', url: 'https://open.spotify.com/search/' },
  { name: 'YouTube Music', url: 'https://music.youtube.com/search?q=' },
  { name: 'SoundCloud', url: 'https://soundcloud.com/search?q=' },
];

const MOOD_MUSIC_MAP: Record<string, { title: string; artist: string }[]> = {
  focused: [
    { title: 'Unmei no Overture', artist: 'Dragon Ball GT' },
    { title: 'Freezer ni Narenai', artist: 'Dragon Ball Z' },
    { title: 'Limit- breaker', artist: 'My Hero Academia' },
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
    { title: ' MIX', artist: 'One Piece Film Red' },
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
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="6"></circle>
      <circle cx="12" cy="12" r="2"></circle>
    </svg>
  ),
  stressed: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"></path>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
      <line x1="9" y1="9" x2="9.01" y2="9"></line>
      <line x1="15" y1="9" x2="15.01" y2="9"></line>
    </svg>
  ),
  tired: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
      <line x1="12" y1="12" x2="12" y2="12.01"></line>
    </svg>
  ),
  motivated: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  ),
};

const Icons = {
  music: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13"></path>
      <circle cx="6" cy="18" r="3"></circle>
      <circle cx="18" cy="16" r="3"></circle>
    </svg>
  ),
  external: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  ),
  search: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  lightbulb: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6"></path>
      <path d="M10 22h4"></path>
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"></path>
    </svg>
  ),
};

export default function MusicPage() {
  const [selectedMood, setSelectedMood] = useState<MoodOption | null>(null);

  const openSearch = (platformUrl: string, query: string) => {
    window.open(`${platformUrl}${encodeURIComponent(query)}`, '_blank');
  };

  const getSuggestions = () => {
    if (!selectedMood) return [];
    return MOOD_MUSIC_MAP[selectedMood.id] || [];
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Study Music</h1>
          <p className="page-subtitle">Curated music suggestions based on your mood</p>
        </div>
      </div>

      <div className="mb-4">
        <h5 className="mb-3 fw-semibold">How are you feeling today?</h5>
        <div className="row g-3">
          {MOOD_OPTIONS.map(mood => {
            const isSelected = selectedMood?.id === mood.id;
            return (
              <div key={mood.id} className="col-6 col-lg-3">
                <div
                  className={`mood-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedMood(mood)}
                >
                  <div style={{ color: '#64748b' }} className="mb-2">
                    {MOOD_ICONS[mood.id]}
                  </div>
                  <h6 className="mood-label">{mood.label}</h6>
                  <p className="mood-description">{mood.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedMood && (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="content-card">
              <div className="card-header">
                <span className="d-flex align-items-center gap-2">
                  <span style={{ color: '#64748b' }}>
                    {Icons.music}
                  </span>
                  Music for {selectedMood.label} Mood
                </span>
                <span className="badge bg-secondary">
                  {getSuggestions().length} tracks
                </span>
              </div>
              <div className="card-body">
                {getSuggestions().map((suggestion, index) => (
                  <div key={index} className="music-suggestion">
                    <div className="d-flex align-items-center gap-3">
                      <div 
                        className="rounded-circle d-flex align-items-center justify-content-center"
                        style={{ 
                          width: '40px', 
                          height: '40px', 
                          background: 'white',
                          border: '1px solid #e2e8f0',
                          color: '#64748b',
                          fontSize: '14px',
                          fontWeight: 600
                        }}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <div className="suggestion-title">{suggestion.title}</div>
                        <small className="text-muted">{suggestion.artist}</small>
                      </div>
                    </div>
                    <div className="platform-buttons">
                      {MUSIC_PLATFORMS.map(platform => (
                        <button
                          key={platform.name}
                          className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
                          onClick={() => openSearch(platform.url, `${suggestion.title} ${suggestion.artist}`)}
                          title={`Search on ${platform.name}`}
                        >
                          {Icons.search}
                          {platform.name.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="content-card">
              <div className="card-header">
                <span className="d-flex align-items-center gap-2">
                  <span style={{ color: '#64748b' }}>
                    {Icons.lightbulb}
                  </span>
                  Quick Access
                </span>
              </div>
              <div className="card-body">
                <div className="d-flex flex-column gap-2">
                  {MUSIC_PLATFORMS.map(platform => (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="quick-action-btn"
                    >
                      <span style={{ color: '#64748b' }}>{Icons.music}</span>
                      Search on {platform.name}
                      <span className="ms-auto" style={{ color: '#94a3b8' }}>{Icons.external}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="content-card mt-4">
        <div className="card-header">
          <span className="d-flex align-items-center gap-2">
            <span style={{ color: '#64748b' }}>
              {Icons.lightbulb}
            </span>
            Study Music Tips
          </span>
        </div>
        <div className="card-body">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="d-flex gap-3">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: '40px', height: '40px', background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}
                >
                  1
                </div>
                <div>
                  <h6 className="mb-1">Anime Openings</h6>
                  <p className="small text-muted mb-0">Upbeat anime openings can boost energy and motivation while studying. Perfect for starting study sessions!</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex gap-3">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: '40px', height: '40px', background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}
                >
                  2
                </div>
                <div>
                  <h6 className="mb-1">K-Pop & J-Pop</h6>
                  <p className="small text-muted mb-0">Upbeat K-Pop and J-Pop tracks keep energy high. Try BTS, BLACKPINK, or Ado for motivation!</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex gap-3">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: '40px', height: '40px', background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}
                >
                  3
                </div>
                <div>
                  <h6 className="mb-1">Emotional Ballads</h6>
                  <p className="small text-muted mb-0">Sad anime ballads like Demon Slayer or Your Name themes help focus during intense study sessions.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex gap-3">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: '40px', height: '40px', background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}
                >
                  4
                </div>
                <div>
                  <h6 className="mb-1">Lo-fi Anime Mixes</h6>
                  <p className="small text-muted mb-0">Lo-fi beats with anime samples create a chill study vibe. Great for late-night study sessions!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
