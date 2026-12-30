import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations.js';
import { getLanguage, setLanguage as applyLanguage } from '../services/demoSession.js';
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getLanguage);
  const isRTL = language === 'ar';
  useEffect(() => {
    function onLanguage(event) { setLanguage(event.detail); }
    window.addEventListener('masar:language', onLanguage);
    applyLanguage(getLanguage());
    return () => window.removeEventListener('masar:language', onLanguage);
  }, []);
  function toggleLanguage() { applyLanguage(language === 'en' ? 'ar' : 'en'); }
  return <LanguageContext.Provider value={{ language, isRTL, t: translations[language], toggleLanguage }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
