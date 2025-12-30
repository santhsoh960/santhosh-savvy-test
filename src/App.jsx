import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import all your components
import Hero from './Hero';
import MapSection from './MapSection';
import BridgeCard from './BridgeCard';
import Services from './Services';
import SoftwareSection from './SoftwareSection';
import ContactFooter from './ContactFooter';
import LinkedGlobal from './LinkedGlobal'; // <--- Import the new page

// We move your entire Home Page into this component
const HomePage = () => (
  <div className="bg-black text-white">
    {/* Navigation to the other page */}
    <nav className="absolute top-0 right-0 p-6 z-50">
      <Link to="/linkedglobal" className="text-white/70 hover:text-white font-semibold text-sm border border-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
        Visit LinkedGlobal →
      </Link>
    </nav>

    <Hero />
    <MapSection />
    <BridgeCard />
    <Services />
    <SoftwareSection />
    <ContactFooter />
  </div>
);

// The Main App now just handles the Routing
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/linkedglobal" element={<LinkedGlobal />} />
      </Routes>
    </Router>
  );
}

export default App;