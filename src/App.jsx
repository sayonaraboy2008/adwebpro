import React from 'react';
import Hero from './components/Hero';
import Courses from './components/Courses';
import CTA from './components/CTA';
import './index.css';

function App() {
  return (
    <div className="app-wrapper">
      <Hero />
      <Courses />
      <CTA />
    </div>
  );
}

export default App;
