import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainLayout } from './components/layout/MainLayout/MainLayout';
import { DashboardPage } from './pages/Dashboard/Dashboard';
import { LandingPage } from './pages/Landing/Landing';

// Lazy-loaded pages for code splitting
const AnalyticsPage = lazy(() =>
  import('./pages/Analytics/Analytics').then((m) => ({ default: m.AnalyticsPage }))
);
const RulesPage = lazy(() =>
  import('./pages/RuleConfiguration/RuleConfiguration').then((m) => ({ default: m.RulesPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFound/NotFound').then((m) => ({ default: m.NotFoundPage }))
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,      // 30s
      gcTime:    5 * 60_000,  // 5min
      retry: 2,
    },
  },
});

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
        <span className="text-xs text-text-muted">Loading...</span>
      </div>
    </div>
  );
}

/**
 * Root application component with React Query provider and React Router.
 */
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Landing Page Route */}
          <Route path="/" element={<LandingPage />} />

          {/* App Routes */}
          <Route path="/app" element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="incidents" element={<DashboardPage />} />
            <Route path="fleet" element={
              <Suspense fallback={<PageLoader />}>
                <NotFoundPage />
              </Suspense>
            } />
            <Route path="analytics" element={
              <Suspense fallback={<PageLoader />}>
                <AnalyticsPage />
              </Suspense>
            } />
            <Route path="rules" element={
              <Suspense fallback={<PageLoader />}>
                <RulesPage />
              </Suspense>
            } />
            <Route path="*" element={
              <Suspense fallback={<PageLoader />}>
                <NotFoundPage />
              </Suspense>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
