import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ScrollProvider } from './context/ScrollContext';
import Navbar from './components/Navbar';
import MagneticCursorBadge from './components/MagneticCursorBadge';
import Footer from './sections/Footer';
import HomePage from './pages/HomePage';

const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteFallback() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center px-5 pt-28 font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-muted)' }}>
      Loading…
    </div>
  );
}

export function AppShell() {
  return (
    <ThemeProvider>
      <ScrollProvider>
        <div className="studio-grain min-h-screen">
          <MagneticCursorBadge />
          <Navbar />
          <main>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/work/:slug" element={<CaseStudyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </ScrollProvider>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
