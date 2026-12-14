import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import AboutPage from './pages/AboutPage';
import AnatomyPage from './pages/AnatomyPage';
import ArExperiencePage from './pages/ArExperiencePage';
import ExplorerPage from './pages/ExplorerPage';
import HomePage from './pages/HomePage';
import MechanicsPage from './pages/MechanicsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <div className="crt-overlay" aria-hidden="true" />
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explorer" element={<ExplorerPage />} />
            <Route path="/anatomy" element={<AnatomyPage />} />
            <Route path="/mechanics" element={<MechanicsPage />} />
            <Route path="/ar" element={<ArExperiencePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
