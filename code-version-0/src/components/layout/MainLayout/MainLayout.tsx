import { Outlet } from 'react-router-dom';
import { Header } from '../Header/Header';
import { AlertDetailModal } from '../../features/AlertDetailFeature/AlertDetailModal/AlertDetailModal';
import { ToastContainer } from '../ToastContainer/ToastContainer';
import { BottomNav } from '../BottomNav/BottomNav';

/**
 * Main application layout — header + scrollable content area.
 * The header is sticky; the main area fills remaining viewport height.
 * AlertDetailModal and ToastContainer live here so they render above all pages.
 */
export function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-base">
      <Header />
      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <Outlet />
      </main>
      <BottomNav />
      {/* Global overlays */}
      <AlertDetailModal />
      <ToastContainer />
    </div>
  );
}
