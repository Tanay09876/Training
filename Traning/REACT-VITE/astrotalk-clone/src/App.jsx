// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/nav' ;
import Compatibility from './pages/Compatibility'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/free-kundli" element={<FreeKundliPage />} />
        <Route path="/kundli-matching" element={<KundliMatchingPage />} />
        <Route path="/compatibility" element={<CompatibilityPage />} />
        <Route path="/calculators" element={<CalculatorsPage />} />
        <Route path="/horoscopes" element={<HoroscopesPage />} />
        <Route path="/chat-with-astrologer" element={<ChatWithAstrologerPage />} />
        <Route path="/astrotalk-store" element={<AstrotalkStorePage />} />
        <Route path="/blogs/love-relationships" element={<LoveRelationshipsPage />} />
        <Route path="/blogs/career-finance" element={<CareerFinancePage />} />
        <Route path="/blogs/health-wellness" element={<HealthWellnessPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
