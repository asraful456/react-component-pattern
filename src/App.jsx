import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import FeaturedJobs from './components/FeaturedJobs';
import Register from './components/Register';
import LoginPage from './components/LoginPage'; // অথবা './components/LoginPage' (আপনার ফাইল যেখানে আছে)
import MediaPlayerSection from './components/MediaPlayerSection';
import SlideingPage from './components/slideingPage'; 

function App() {
  return (
    <Router>
      {/* নেভবার সব পেজেই উপরে থাকবে */}
      <Navbar />

      <Routes>
        {/* হোম পেজ রুট */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <StatsSection />
              <FeaturedJobs />
              <SlideingPage /> 
              <MediaPlayerSection /> 
            </>
          }
        />

        {/* লগইন পেজ রুট */}
        <Route path="/login" element={<LoginPage />} />

        {/* রেজিস্টার পেজ রুট */}
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;