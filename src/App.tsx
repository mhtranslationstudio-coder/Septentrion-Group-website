import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './sections/Navigation';
import Footer from './sections/Footer';
import HomePage from './pages/HomePage';
import QuotePage from './pages/QuotePage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import CookiesPage from './pages/CookiesPage';
import PartnerPage from './pages/PartnerPage';
import TeamPage from './pages/TeamPage';
import HowItWorksPage from './pages/HowItWorksPage';
import OutsourcingPage from './pages/OutsourcingPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import PlanTripPage from './pages/PlanTripPage';
import AccommodationsPage from './pages/AccommodationsPage';
import CompareCostsPage from './pages/CompareCostsPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="relative">
        {/* Grain overlay */}
        <div className="grain-overlay" />
        
        {/* Navigation */}
        <Navigation />
        
        {/* Main content */}
        <main className="relative">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/cookies" element={<CookiesPage />} />
            <Route path="/partner" element={<PartnerPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/outsourcing" element={<OutsourcingPage />} />
            <Route path="/capabilities" element={<CapabilitiesPage />} />
            <Route path="/plan-trip" element={<PlanTripPage />} />
            <Route path="/accommodations" element={<AccommodationsPage />} />
            <Route path="/compare-costs" element={<CompareCostsPage />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
