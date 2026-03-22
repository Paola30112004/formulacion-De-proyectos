import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Lock, Eye, 
  ChevronRight, ChevronLeft, 
  Moon, Sun, Dumbbell, TrendingUp, Medal,
  Check
} from 'lucide-react';
import { useStore } from '../appStore';
import BlurText from './animations/BlurText';
import ScrollReveal from './animations/ScrollReveal';
import './Onboarding.css';

// --- Sub-components ---

const Stepper = ({ currentStep }: { currentStep: number }) => {
  return (
    <div className="stepper-container">
      {[1, 2, 3].map((step) => (
        <React.Fragment key={step}>
          <div className={`step-circle ${step <= currentStep ? 'active' : ''}`}>
            {step}
          </div>
          {step < 3 && (
            <div className={`step-line ${step < currentStep ? 'active' : ''}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const CustomInput = ({ label, icon: Icon, placeholder, type = "text", value, onChange }: any) => (
  <div className="input-group">
    <label className="input-label">{label}</label>
    <div className="input-wrapper">
      <div className="input-icon">
        <Icon size={20} />
      </div>
      <input 
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="onboarding-input"
      />
      {type === "password" && (
        <button className="password-toggle">
          <Eye size={20} />
        </button>
      )}
    </div>
  </div>
);

// --- Main Component ---

export const OnboardingScreen = () => {
  const { user, setUser, currentStep, setStep, isDarkMode, toggleDarkMode, setView } = useStore();

  const nextStep = () => {
    if (currentStep < 3) {
      setStep(currentStep + 1);
    } else {
      alert("¡Perfil completado! Bienvenido a Also Fitness.");
    }
  };
  
  const prevStep = () => currentStep > 1 && setStep(currentStep - 1);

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
            text="Bienvenido a Also Fitness" 
            delay={0.05} 
            animateBy="words" 
            direction="top"
          />
        </div>
        <ScrollReveal delay={0.4}>
          <p className="step-subtitle">
            {currentStep === 1 && "Datos personales"}
            {currentStep === 2 && "Tu información física"}
            {currentStep === 3 && "Metas de fitness"}
          </p>
        </ScrollReveal>
      </div>

      {/* Stepper */}
      <Stepper currentStep={currentStep} />

      {/* Content */}
      <div className="form-container">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <ScrollReveal delay={0.1}>
                <CustomInput 
                  label="Nombre" 
                  icon={User} 
                  placeholder="Ingresa tu nombre" 
                  value={user.name}
                  onChange={(val: string) => setUser({ name: val })}
                />
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <CustomInput 
                  label="Correo Electronico" 
                  icon={Mail} 
                  placeholder="tu.correo@ejemplo.com" 
                  value={user.email}
                  onChange={(val: string) => setUser({ email: val })}
                />
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <CustomInput 
                  label="Contraseña" 
                  icon={Lock} 
                  placeholder="Crea una contraseña segura" 
                  type="password" 
                />
              </ScrollReveal>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <ScrollReveal delay={0.1}>
                <label className="input-label">Género</label>
                <div className="gender-grid">
                  {['Hombre', 'Mujer', 'Otro'].map((g) => (
                    <motion.button
                      key={g}
                      onClick={() => setUser({ gender: g.toLowerCase() as any })}
                      className={`selector-card ${user.gender === g.toLowerCase() ? 'active' : ''}`}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {g}
                    </motion.button>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="range-container">
                  <div className="range-header">
                    <label className="range-label">Edad</label>
                    <span className="range-value">{user.age} años</span>
                  </div>
                  <input 
                    type="range" 
                    min="16" max="80" 
                    value={user.age}
                    onChange={(e) => setUser({ age: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="flex gap-4 mb-4">
                  <div style={{ flex: 1 }}>
                    <label className="input-label text-sm">Altura (cm)</label>
                    <input 
                      type="number"
                      className="onboarding-input" 
                      style={{ paddingLeft: '16px' }}
                      value={user.height}
                      placeholder="Ej: 175"
                      step="1"
                      onChange={(e) => setUser({ height: e.target.value === '' ? '' : parseInt(e.target.value) })}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="input-label text-sm">Peso (kg)</label>
                    <input 
                      type="number"
                      className="onboarding-input" 
                      style={{ paddingLeft: '16px' }}
                      value={user.weight}
                      placeholder="Ej: 70.5"
                      step="0.1"
                      onChange={(e) => setUser({ weight: e.target.value === '' ? '' : parseFloat(e.target.value) })}
                    />
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <label className="input-label">Nivel de Experiencia</label>
                <div className="experience-grid">
                  {[
                    { id: 'beginner', label: 'Principiante', desc: 'Nuevo en fitness', icon: Dumbbell },
                    { id: 'intermediate', label: 'Intermedio', desc: '1-3 años exp.', icon: TrendingUp },
                    { id: 'advanced', label: 'Avanzado', desc: '3+ años exp.', icon: Medal },
                  ].map((level) => {
                    const Icon = level.icon;
                    return (
                      <motion.button
                        key={level.id}
                        onClick={() => {
                          console.log("Setting level to:", level.id);
                          setUser({ level: level.id as any });
                        }}
                        className={`selector-card level-card ${user.level === level.id ? 'active' : ''}`}
                        type="button"
                        style={{ cursor: 'pointer', zIndex: 10 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Icon size={24} />
                        <div className="level-label">{level.label}</div>
                        <div className="level-desc">{level.desc}</div>
                      </motion.button>
                    );
                  })}
                </div>
              </ScrollReveal>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <ScrollReveal delay={0.1}>
                <label className="input-label">Objetivos de Fitness</label>
                <p className="text-text-gray text-sm mb-4">Selecciona todos los que apliquen a ti</p>
                
                <div className="goals-card mb-8">
                  {[
                    'Perder Peso 📉',
                    'Ganar Músculo 💪',
                    'Tonificar Cuerpo ✨',
                    'Aumentar Resistencia 🏃‍♂️',
                    'Fitness General 🏋️‍♀️'
                  ].map((goal) => (
                    <motion.div key={goal} 
                         className="goal-item" 
                         onClick={() => {
                           console.log("Toggling goal:", goal);
                           const newGoals = user.goals.includes(goal) 
                             ? user.goals.filter(g => g !== goal) 
                             : [...user.goals, goal];
                           setUser({ goals: newGoals });
                         }}
                         style={{ cursor: 'pointer', zIndex: 10 }}
                         whileHover={{ x: 5, backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' }}
                         whileTap={{ scale: 0.99 }}
                    >
                      <div className={`checkbox-custom ${user.goals.includes(goal) ? 'checked' : ''}`}>
                        {user.goals.includes(goal) && <Check size={16} />}
                      </div>
                      <span>{goal}</span>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="selector-card" style={{ textAlign: 'left', cursor: 'default' }}>
                  <div className="font-bold mb-2">Resumen de tu Perfil</div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-gray">Edad:</span>
                    <span className="text-neon font-bold">{user.age} años</span>
                  </div>
                </div>
              </ScrollReveal>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Navigation */}
      <div className="footer-nav">
        <div className="footer-content">
          <div className="nav-buttons">
            {currentStep > 1 && (
              <motion.button 
                onClick={prevStep} 
                className="btn-secondary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft size={20} />
                <span>Atras</span>
              </motion.button>
            )}
            <motion.button 
              onClick={nextStep} 
              className="btn-primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{currentStep === 3 ? "Comenzar" : "Siguiente"}</span>
              <ChevronRight size={20} />
            </motion.button>
          </div>
          <div style={{ textAlign: 'center', fontSize: '15px', color: 'var(--text-gray)' }}>
            ¿Ya tienes una cuenta? <motion.button 
              className="brand-accent font-bold cursor-pointer hover:underline" 
              onClick={() => setView('login')}
              style={{ marginLeft: '4px', background: 'none', border: 'none', padding: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Iniciar Sesión
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
