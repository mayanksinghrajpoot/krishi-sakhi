'use client';

import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    "Dashboard": "Dashboard",
    "Farmer's Diary": "Farmer's Diary",
    "Disease Detection": "Disease Detection",
    "Personalized Advisory": "Personalized Advisory",
    "Welcome back, Farmer!": "Welcome back, Farmer!",
  },
  hi: {
    "Dashboard": "डैशबोर्ड",
    "Farmer's Diary": "किसान की डायरी",
    "Disease Detection": "रोग पहचान",
    "Personalized Advisory": "व्यक्तिगत सलाह",
    "Welcome back, Farmer!": "वापस स्वागत है, किसान!",
  },
  bn: {
    "Dashboard": "ড্যাশবোর্ড",
    "Farmer's Diary": "কৃষকের ডায়েরি",
    "Disease Detection": "রোগ সনাক্তকরণ",
    "Personalized Advisory": "ব্যক্তিগতকৃত পরামর্শ",
    "Welcome back, Farmer!": "আবারও স্বাগতম, কৃষক!",
  },
  te: {
    "Dashboard": "డాష్‌బోర్డ్",
    "Farmer's Diary": "రైతు డైరీ",
    "Disease Detection": "వ్యాధి నిర్ధారణ",
    "Personalized Advisory": "వ్యక్తిగతీకరించిన సలహా",
    "Welcome back, Farmer!": " తిరిగి స్వాగతం, రైతు!",
  },
  mr: {
    "Dashboard": "डॅशबोर्ड",
    "Farmer's Diary": "शेतकरी डायरी",
    "Disease Detection": "रोग निदान",
    "Personalized Advisory": "वैयक्तिकृत सल्ला",
    "Welcome back, Farmer!": "पुन्हा स्वागत आहे, शेतकरी!",
  },
  ta: {
    "Dashboard": "แดชบอร์ด",
    "Farmer's Diary": "விவசாயி டைரி",
    "Disease Detection": "நோய் கண்டறிதல்",
    "Personalized Advisory": "தனிப்பயனாக்கப்பட்ட ஆலோசனை",
    "Welcome back, Farmer!": " மீண்டும் வருக, விவசாயி!",
  },
  pa: {
    "Dashboard": "ਡੈਸ਼ਬੋਰਡ",
    "Farmer's Diary": "ਕਿਸਾਨ ਦੀ ਡਾਇਰੀ",
    "Disease Detection": "ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ",
    "Personalized Advisory": "ਨਿੱਜੀ ਸਲਾਹ",
    "Welcome back, Farmer!": "ਜੀ ਆਇਆਂ ਨੂੰ, ਕਿਸਾਨ!",
  },
};

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'mr', name: 'मराठी' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ' },
];

const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  const t = (key) => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
