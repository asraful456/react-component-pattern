
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import FeaturedJobs from './components/FeaturedJobs';
import Register from './components/Register';
import LoginPage from './components/LoginPage';
import MediaPlayerSection from './components/MediaPlayerSection';
import SlideingPage from './components/slideingPage'; 
import VideoGalleryPage from './components/VideoGalleryPage';

function App() {
  return (
    <Router>
 
      <div className="overflow-x-hidden w-full min-h-screen">
        <Navbar />

        <Routes>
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
          <Route path="/videos" element={<VideoGalleryPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;