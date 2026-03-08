import React, { useState, useEffect } from 'react';
import Splash from './Splash';
import Onboarding from './Onboarding';
import Home from './Home';
import EventCreation from './EventCreation';
import RSVPPage from './RSVPPage';
import RSVPPage from './RSVPPage';

function App() {
  const [currentScreen, setCurrentScreen] = useState('splash'); // 'splash' | 'onboarding' | 'home' | 'creation' | 'rsvp'

  useEffect(() => {
    // Phase 1: Show Splash for 2.5 seconds, then go to Onboarding
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleSignIn = () => {
    setCurrentScreen('home');
  };

  const handleNavigateCreation = () => {
    setCurrentScreen('creation');
  };

  const handleFinalize = () => {
    setCurrentScreen('rsvp');
  };

  const handleEditSchedule = () => {
    setCurrentScreen('creation');
  };

  return (
    <div className="transition-opacity duration-1000 ease-in-out">
      {currentScreen === 'splash' && <Splash />}
      {currentScreen === 'onboarding' && <Onboarding onSignIn={handleSignIn} />}
      {currentScreen === 'home' && <Home onNavigateCreation={handleNavigateCreation} />}
      {currentScreen === 'creation' && <EventCreation onFinalize={handleFinalize} />}
      {currentScreen === 'rsvp' && <RSVPPage onEditSchedule={handleEditSchedule} />}
    </div>
  );
}

export default App;
