import { useState, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';

// Providers
import { ThemeProvider } from '@/components/theme-provider';
import { AuthProvider } from '@/contexts/AuthContext';
import { AuthModalProvider } from '@/contexts/AuthModalContext';
import { AppConfigProvider } from '@/contexts/AppConfigContext';
import { CurrencyProvider } from '@/contexts/CurrencyContext';
import { RateProvider } from '@/contexts/RateContext';
import { NotificationProvider } from '@/contexts/NotificationContext';

// Components
import Preloader from '@/components/ui/Preloader';
import AuthModal from '@/components/auth/AuthModal';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './components/landing-page';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import AdminPage from './pages/AdminPage';
import AboutUsPage from './pages/AboutUsPage';
import LeaderboardPage from './pages/LeaderboardPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import DemoPage from './pages/DemoPage';
import ExchangePortalPage from './pages/ExchangePortalPage';
import BuySellPage from './pages/BuySellPage';
import UserDashboardPage from './pages/UserDashboardPage';
import TrackOrderPage from './pages/TrackOrderPage';

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/exchange" element={<ExchangePortalPage />} />
        <Route path="/buy-sell" element={<BuySellPage />} />
        <Route path="/track/:id" element={<TrackOrderPage />} />
        <Route path="/dashboard/*" element={<ProtectedRoute><UserDashboardPage /></ProtectedRoute>} />
        <Route path="/admin/*" element={<ProtectedRoute adminOnly={true}><AdminPage /></ProtectedRoute>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <AppConfigProvider>
        <CurrencyProvider>
          <RateProvider>
            <AuthProvider>
              <AuthModalProvider>
                <NotificationProvider>
                  <AnimatePresence mode="wait">
                    {loading && <Preloader />}
                  </AnimatePresence>
                  {!loading && (
                    <div className="flex flex-col min-h-screen">
                      <AppRoutes />
                      <AuthModal />
                      <Toaster richColors />
                    </div>
                  )}
                </NotificationProvider>
              </AuthModalProvider>
            </AuthProvider>
          </RateProvider>
        </CurrencyProvider>
      </AppConfigProvider>
    </ThemeProvider>
  );
}
