import React from 'react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { LoginScreen } from './components/LoginScreen';
import { useStore } from './appStore';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';

function App() {
  const { view } = useStore();

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {view === 'onboarding' ? (
          <motion.div 
            key="onboarding"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <OnboardingScreen />
          </motion.div>
        ) : (
          <motion.div 
            key="login"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <LoginScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;