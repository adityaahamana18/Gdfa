import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from './context/AuthContext';
import { siteService } from './api/client';

// Layouts & Nav
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Ticker } from './components/common/Ticker';
import { ScrollToTop } from './components/common/ScrollToTop';
import { CinematicIntro, PageTransitionWrapper } from './components/motion/Motion';

// Public Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Governance } from './pages/Governance';
import { Constitution } from './pages/Constitution';
import { Competitions } from './pages/Competitions';
import { Matches } from './pages/Matches';
import { Clubs } from './pages/Clubs';
import { Officials } from './pages/Officials';
import { News } from './pages/News';
import { NewsDetail } from './pages/NewsDetail';
import { Gallery } from './pages/Gallery';
import { Documents } from './pages/Documents';
import { GetInvolved } from './pages/GetInvolved';
import { Contact } from './pages/Contact';
import { SecretaryVinayKadam } from './pages/SecretaryVinayKadam';
import { NotFound } from './pages/NotFound';

// Admin Portal
import { AdminLogin } from './admin/AdminLogin';
import { AdminLayout } from './admin/AdminLayout';
import { Dashboard } from './admin/Dashboard';
import { HomepageManager } from './admin/HomepageManager';
import { NewsManager } from './admin/NewsManager';
import { CompetitionManager } from './admin/CompetitionManager';
import { ClubsManager } from './admin/ClubsManager';
import { CommitteeManager } from './admin/CommitteeManager';
import { MediaDocumentsManager } from './admin/MediaDocumentsManager';
import { EnquiriesManager } from './admin/EnquiriesManager';
import { SettingsManager } from './admin/SettingsManager';
import { UsersManager } from './admin/UsersManager';
import { AuditLogs } from './admin/AuditLogs';

// Protected Route Component
const ProtectedAdminRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) {
    return <Navigate to="/admin-portal/login" replace />;
  }
  return children;
};

export default function App() {
  const [settings, setSettings] = useState(() => {
    try {
      const cached = localStorage.getItem('gdfa_settings_cache');
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin-portal');
  const [appReady, setAppReady] = useState(Boolean(settings));
  const [showIntro, setShowIntro] = useState(() => !window.location.pathname.startsWith('/admin-portal'));

  useEffect(() => {
    const handleSettingsUpdated = (e) => {
      if (e.detail) {
        setSettings(e.detail);
      }
    };
    window.addEventListener('gdfa_settings_updated', handleSettingsUpdated);

    const readyFallback = setTimeout(() => setAppReady(true), 2500);

    siteService.getSettings()
      .then((data) => {
        if (data) {
          setSettings(data);
          try {
            localStorage.setItem('gdfa_settings_cache', JSON.stringify(data));
          } catch (e) {}
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        setAppReady(true);
        clearTimeout(readyFallback);
      });

    return () => {
      clearTimeout(readyFallback);
      window.removeEventListener('gdfa_settings_updated', handleSettingsUpdated);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden w-full max-w-full">
      {/* Universal Scroll To Top on Route Changes */}
      <ScrollToTop />

      {/* 1. Cinematic 3D Stadium Football Preloader during Website Initialization */}
      {showIntro && !isAdminRoute && (
        <CinematicIntro isAppReady={appReady} onComplete={() => setShowIntro(false)} />
      )}

      {/* Public Header & Live Ticker */}
      {!isAdminRoute && (
        <>
          {settings?.ticker_active && <Ticker message={settings.announcement_ticker} />}
          <Navbar settings={settings} />
        </>
      )}

      {/* Main Routes with Smooth Cinematic Page Transitions */}
      <div className="flex-1">
        {isAdminRoute ? (
          <Routes>
            <Route path="/admin-portal/login" element={<AdminLogin />} />
            <Route
              path="/admin-portal"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout />
                </ProtectedAdminRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="homepage" element={<HomepageManager />} />
              <Route path="news" element={<NewsManager />} />
              <Route path="competitions" element={<CompetitionManager />} />
              <Route path="clubs" element={<ClubsManager />} />
              <Route path="committee" element={<CommitteeManager />} />
              <Route path="media" element={<MediaDocumentsManager />} />
              <Route path="enquiries" element={<EnquiriesManager />} />
              <Route path="settings" element={<SettingsManager />} />
              <Route path="users" element={<UsersManager />} />
              <Route path="audit-logs" element={<AuditLogs />} />
            </Route>
          </Routes>
        ) : (
          <AnimatePresence mode="wait">
            <PageTransitionWrapper routeKey={location.pathname}>
              <Routes location={location}>
                {/* Public Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/governance" element={<Governance />} />
                <Route path="/secretary-vinay-kadam" element={<SecretaryVinayKadam settings={settings} />} />
                <Route path="/constitution" element={<Constitution />} />
                <Route path="/competitions" element={<Competitions />} />
                <Route path="/matches" element={<Matches />} />
                <Route path="/clubs" element={<Clubs />} />
                <Route path="/officials" element={<Officials />} />
                <Route path="/news" element={<News />} />
                <Route path="/news/:slug" element={<NewsDetail />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/documents" element={<Documents />} />
                <Route path="/get-involved" element={<GetInvolved />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<About />} />
                <Route path="/terms" element={<Constitution />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransitionWrapper>
          </AnimatePresence>
        )}
      </div>

      {/* Public Footer */}
      {!isAdminRoute && <Footer settings={settings} />}
    </div>
  );
}
