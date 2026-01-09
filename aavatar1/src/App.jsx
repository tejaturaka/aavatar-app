import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Main pages (Level 1)
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

// Service pages (Level 2 - inside the Services folder)
import CareerPage from './pages/Services/CareerPage';
import DigitalPage from './pages/Services/DigitalPage';
import SpiritualPage from './pages/Services/SpiritualPage';
import WellnessPage from './pages/Services/WellnessPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Folder-specific routes */}
            <Route path="/career" element={<CareerPage />} />
            <Route path="/digital" element={<DigitalPage />} />
            <Route path="/spiritual" element={<SpiritualPage />} />
            <Route path="/wellness" element={<WellnessPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;