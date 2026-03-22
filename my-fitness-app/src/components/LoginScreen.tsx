import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, ChevronRight, Moon, Sun } from 'lucide-react';
import { useStore } from '../appStore';
import BlurText from './animations/BlurText';
import ScrollReveal from './animations/ScrollReveal';

export const LoginScreen = () => {
  const { isDarkMode, toggleDarkMode, setView } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Funcionalidad de inicio de sesión próximamente...');
  };

  return (
    <div className={`onboarding-screen ${!isDarkMode ? 'light-mode' : ''}`}>
      {/* Dark Mode Toggle */}
      <motion.button 
        className="dark-mode-toggle" 
        onClick={toggleDarkMode}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
      </motion.button>

      {/* Header */}
      <div className="onboarding-header">
        <div className="brand-title">
          <BlurText 
            text="Bienvenido de nuevo" 
            delay={0.05} 
            animateBy="words" 
            direction="top"
          />
        </div>
        <ScrollReveal delay={0.4}>
          <p className="step-subtitle">Ingresa tus credenciales</p>
        </ScrollReveal>
      </div>

      {/* Form Content */}
      <div className="form-container">
        <ScrollReveal delay={0.1}>
          <div className="input-group">
            <label className="input-label">Correo Electrónico 📧</label>
            <div className="input-wrapper">
              <div className="input-icon">
                <Mail size={20} />
              </div>
              <input 
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="onboarding-input"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="input-group">
            <label className="input-label">Contraseña 🔒</label>
            <div className="input-wrapper">
              <div className="input-icon">
                <Lock size={20} />
              </div>
              <input 
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="onboarding-input"
              />
              <button className="password-toggle">
                <Eye size={20} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="mt-8">
          <motion.button 
            onClick={handleLogin} 
            className="btn-primary"
            style={{ width: '100%' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Ingresar</span>
            <ChevronRight size={20} />
          </motion.button>
        </ScrollReveal>
      </div>

      {/* Footer link to switch to registration */}
      <div className="footer-nav" style={{ position: 'relative', marginTop: '40px', background: 'transparent', boxShadow: 'none' }}>
        <div style={{ textAlign: 'center', fontSize: '15px', color: 'var(--text-gray)' }}>
          ¿No tienes una cuenta? <span className="brand-accent font-bold cursor-pointer hover:underline" onClick={() => setView('onboarding')} style={{ marginLeft: '4px' }}>Registrate aquí</span>
        </div>
      </div>
    </div>
  );
};
