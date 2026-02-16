
import React from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Parks from './pages/Parks';
import WildlifePage from './pages/Wildlife';
import Conservation from './pages/Conservation';
import SuccessStories from './pages/SuccessStories';
import Feedback from './pages/Feedback';
import InteractiveMap from './pages/InteractiveMap';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIConservator from './components/AIConservator';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/parks" element={<Parks />} />
            <Route path="/map" element={<InteractiveMap />} />
            <Route path="/wildlife" element={<WildlifePage />} />
            <Route path="/conservation" element={<Conservation />} />
            <Route path="/stories" element={<SuccessStories />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </main>
        <AIConservator />
        <Footer />
      </div>
    </Router>
  );
};

export default App;
