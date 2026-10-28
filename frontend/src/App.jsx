import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from './context/AuthContext';
import { siteService } from './api/client';

// Layouts & Nav
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Ticker } from './components/common/Ticker';
import { CinematicIntro, MOTION_EASE } from './components/motion/Motion';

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
  const [settings, setSettings] = useState(null);
  const location = useLocation();

  useEffect(() => {
    siteService.getSettings()
      .then((data) => setSettings(data))
      .catch((err) => console.error(err));
  }, []);

  const isAdminRoute = location.pathname.startsWith('/admin-portal');

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Cinematic Intro on First Homepage Visit (Session-based, 1.2s) */}
      {location.pathname === '/' && <CinematicIntro />}

      {/* Public Header & Live Ticker */}
      {!isAdminRoute && (
        <>
          {settings?.ticker_active && <Ticker message={settings.announcement_ticker} />}
          <Navbar settings={settings} />
        </>
      )}

      {/* Main Routes */}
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
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
          >
            <Routes location={location}>
              {/* Public Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/governance" element={<Governance />} />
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
          </motion.div>
        )}
      </div>

      {/* Public Footer */}
      {!isAdminRoute && <Footer settings={settings} />}
    </div>
  );
}

