import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import LifeDesign from './components/LifeDesign';
import DesignAtlas from './components/DesignAtlas';
import MediaCoverage from './components/MediaCoverage';
import HomeJourney from './components/HomeJourney';
import Transformations from './components/Transformations';
import Testimonials from './components/Testimonials';
import Collaborations from './components/Collaborations';
import ExperienceCTA from './components/ExperienceCTA';
import FAQ from './components/FAQ';
import ConsultationForm from './components/ConsultationForm';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 500);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Stats />
        <LifeDesign />
        <DesignAtlas />
        <MediaCoverage />
        <HomeJourney />
        <Transformations />
        <Testimonials />
        <Collaborations />
        <ExperienceCTA />
        <FAQ />
        <ConsultationForm />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;