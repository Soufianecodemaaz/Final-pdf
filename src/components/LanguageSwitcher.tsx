import React, { useState } from 'react';
import { LANGUAGES, SupportedLocale } from '../types';
import { Globe, ChevronDown } from 'lucide-react';

interface LanguageSwitcherProps {
  currentLocale: SupportedLocale;
  onSelectLanguage: (locale: SupportedLocale) => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentLocale,
  onSelectLanguage,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentLangObj = LANGUAGES.find((l) => l.code === currentLocale) || LANGUAGES[3];

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all shadow-xs"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="text-base">{currentLangObj.flag}</span>
        <span className="hidden sm:inline-block text-slate-800 font-semibold">
          {currentLangObj.nativeName}
        </span>
        <span className="sm:hidden text-slate-800 font-semibold uppercase">{currentLangObj.code}</span>
        <ChevronDown className="w-4 h-4 text-slate-400" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 z-50 mt-2 w-48 rounded-xl bg-white shadow-xl ring-1 ring-black/5 divide-y divide-slate-100 focus:outline-none overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="py-1">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onSelectLanguage(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors ${
                    currentLocale === lang.code
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{lang.flag}</span>
                    <span>{lang.nativeName}</span>
                  </div>
                  {currentLocale === lang.code && (
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
