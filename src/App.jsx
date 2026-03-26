import React from 'react';
import CanvasSequence from './components/CanvasSequence';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import TiltedDock from './components/ui/tilted-dock';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <CanvasSequence />
      <FeaturesSection />
      <Footer />
      <TiltedDock />
    </div>
  );
}

export default App;
