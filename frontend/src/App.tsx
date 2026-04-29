import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import CivicAssistant from './components/CivicAssistant';

// Lazy load components for better initial load efficiency
const Home = lazy(() => import('./pages/Home'));
const MapComponent = lazy(() => import('./pages/Map'));
const Quiz = lazy(() => import('./pages/Quiz'));
const RegistrationWalkthrough = lazy(() => import('./pages/RegistrationWalkthrough'));

const LoadingFallback = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'var(--text-secondary)' }}>
    <div className="animate-fade-in">Loading CivicEdu...</div>
  </div>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <Navbar />
          <main>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<RegistrationWalkthrough />} />
                <Route path="/map" element={<MapComponent />} />
                <Route path="/quiz" element={<Quiz />} />
              </Routes>
            </Suspense>
          </main>
          <CivicAssistant />
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;
