import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MapComponent from './pages/Map';
import Quiz from './pages/Quiz';
import CivicAssistant from './components/CivicAssistant';
import RegistrationWalkthrough from './pages/RegistrationWalkthrough';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<RegistrationWalkthrough />} />
              <Route path="/map" element={<MapComponent />} />
              <Route path="/quiz" element={<Quiz />} />
            </Routes>
          </main>
          <CivicAssistant />
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;
