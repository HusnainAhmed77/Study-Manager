'use client';

import { useRef, useState } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import TourProvider from '@/components/TourProvider';

function AppFooter() {
  const { exportData, importData } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'study-manager-data.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      setMessage(importData(parsed) ? 'Data imported.' : 'Could not import this file.');
    } catch {
      setMessage('Could not import this file.');
    }
  };

  return (
    <footer className="app-footer">
      <span className="app-footer-text">Your data is saved in this browser.</span>
      <div className="app-footer-actions">
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={handleExport}>
          Export data
        </button>
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => fileInputRef.current?.click()}>
          Import data
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="visually-hidden"
          onChange={handleImportFile}
          aria-label="Import data file"
        />
        {message && (
          <span role="status" className="app-footer-status">
            {message}
          </span>
        )}
      </div>
    </footer>
  );
}

function AppShell({ children }: { children: React.ReactNode }) {
  const { loaded } = useApp();

  if (!loaded) {
    return (
      <div className="page-container">
        <p className="loading-state" role="status">
          Loading your study plan…
        </p>
      </div>
    );
  }

  return (
    <>
      <main>{children}</main>
      <AppFooter />
    </>
  );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <TourProvider>
        <Navbar />
        <AppShell>{children}</AppShell>
      </TourProvider>
    </AppProvider>
  );
}
