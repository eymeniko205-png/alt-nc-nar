'use client';

import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/siteData';
import { SiteProvider } from '@/components/SiteProvider';
import MotionController from '@/components/MotionController';
import NewYearGui from '@/components/NewYearGui';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AiAssistant from '@/components/AiAssistant';
import Modals from '@/components/Modals';
import MobileDock from '@/components/MobileDock';

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.toLowerCase().includes('adminpanelalt');

  if (isAdmin) {
    return <SiteProvider>{children}</SiteProvider>;
  }

  return (
    <SiteProvider>
      <MotionController />
      <NewYearGui />
      <Navbar />

      <div key={pathname} className="route-stage">
        {children}
      </div>

      <Footer />

      {/* Right Floating Call Button */}
      <a href={`tel:${SITE.phoneTel}`} className="fab-call magnetic" aria-label={`Hemen Ara: ${SITE.phoneDisplay}`}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>{SITE.phoneDisplay}</span>
      </a>

      <AiAssistant />
      <MobileDock />
      <Modals />
    </SiteProvider>
  );
}
