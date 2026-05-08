import React, { createContext, useState, useContext } from 'react';
import { translations } from '../constants/translations';

const LanguageContext = createContext({});

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // Default to English ('en', 'es', 'hi')

  // The translation function `t` looks up the string in the current language dictionary.
  // Falls back to english if translation is missing.
  const t = (key) => {
    if (translations[language] && translations[language][key]) {
      return translations[language][key];
    }
    return translations['en'][key] || key;
  };

  const setAppLanguage = (langCode) => {
    if (['en', 'es', 'hi'].includes(langCode)) {
      setLanguage(langCode);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setAppLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
