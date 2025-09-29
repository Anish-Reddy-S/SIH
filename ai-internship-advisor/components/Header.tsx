
import React from 'react';
import type { Language } from '../types';
import { translations } from '../constants/translations';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  handleLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, handleLogout }) => {
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <header className="bg-blue-800 text-white shadow-md">
      <div className="max-w-5xl mx-auto p-4 flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-bold">{translations[language].appTitle}</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className={`text-sm font-semibold ${language === 'en' ? 'text-white' : 'text-blue-300'}`}>EN</span>
            <button
              onClick={toggleLanguage}
              className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-800 focus:ring-white"
            >
              <span
                className={`${
                  language === 'hi' ? 'translate-x-6' : 'translate-x-1'
                } inline-block w-4 h-4 transform bg-white rounded-full transition-transform`}
              />
            </button>
            <span className={`text-sm font-semibold ${language === 'hi' ? 'text-white' : 'text-blue-300'}`}>HI</span>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm font-semibold bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-md transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
