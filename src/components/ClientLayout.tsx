'use client';

import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <Navbar />
      <main>{children}</main>
    </AppProvider>
  );
}
