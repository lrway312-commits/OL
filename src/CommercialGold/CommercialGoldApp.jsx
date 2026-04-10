import React from 'react';
import GlobalNav from './components/GlobalNav';
import HomeHero from './components/HomeHero';
import TrustBuilder from './components/TrustBuilder';
import ModularGrid from './components/ModularGrid';
import JournalSection from './components/JournalSection';
import LuxuryFooter from '../GiellyGold/components/LuxuryFooter'; // Reusing and adjusting
import ScrollManager from '../ModernGold3/components/ScrollManager';
import './CommercialGold.css';

const CommercialGoldApp = () => {
  return (
    <ScrollManager>
      <div className="bg-cg-bg min-h-screen">
        {/* Universal Commercial Navigation */}
        <GlobalNav />
        
        <main>
          {/* Stage 1: The First Impression (Editorial split) */}
          <HomeHero />

          {/* Stage 2: The Value Chain (Trust Signals) */}
          <TrustBuilder />

          {/* Stage 3: The Full Kiosk (12+ High Density Grid) */}
          <ModularGrid />

          {/* Stage 4: Brand Culture (Journal) */}
          <JournalSection />

          <div className="h-[10vh] bg-cg-bg"></div>
        </main>

        <LuxuryFooter />
      </div>
    </ScrollManager>
  );
};

export default CommercialGoldApp;
