
import { useEffect } from 'react';
import { LanguageContext } from './LanguageContext.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export default function LanguageProvider({ children }) {
  const [storedLanguage, setLanguage] =
    useLocalStorage('portfolio-language', 'vi');

  const language =
    storedLanguage === 'en' ? 'en' : 'vi';

  /* UPDATE HTML LANGUAGE */

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  /* SWITCH LANGUAGE */

  function toggleLanguage() {
    setLanguage(
      language === 'vi' ? 'en' : 'vi'
    );
  }

  /* TRANSLATION FUNCTION */

  function t(vi, en) {
    return language === 'en' ? en : vi;
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
