import React from 'react';
import { ReactLenis } from 'lenis/react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import StatsAndRecords from './components/StatsAndRecords';
import TrophyShelf from './components/TrophyShelf';
import BiographyTimeline from './components/BiographyTimeline';
import DataViz from './components/DataViz';
import Quotes from './components/Quotes';
import ChildhoodDefiance from './components/ChildhoodDefiance';
import InteractiveEras from './components/InteractiveEras';
import FactGrid from './components/FactGrid';
import Gallery from './components/Gallery';
import GlobalImpact from './components/GlobalImpact';
import LegacyCards from './components/LegacyCards';
import TheRivalry from './components/TheRivalry';
import EmotionalJourney from './components/EmotionalJourney';
import FunFacts from './components/FunFacts';
import FamilyAnchor from './components/FamilyAnchor';
import GoatSection from './components/GoatSection';
import Footer from './components/Footer';

function App() {
  return (
    <ReactLenis root>
      <div className="bg-[#050505] min-h-screen font-sans selection:bg-accent-gold selection:text-black">
        <Preloader />
        <CustomCursor />
        <Hero />
        <Quotes />
        <ChildhoodDefiance />
        <StatsAndRecords />
        <TrophyShelf />
        <InteractiveEras />
        <BiographyTimeline />
        <DataViz />
        <FactGrid />
        <Gallery />
        <GlobalImpact />
        <LegacyCards />
        <TheRivalry />
        <EmotionalJourney />
        <FunFacts />
        <FamilyAnchor />
        <GoatSection />
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;
