import React from 'react';
import { SupportedLocale } from '../types';
import { getTranslations } from '../lib/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import { FileCheck, Sparkles, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  currentLocale: SupportedLocale;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentLocale, onNavigate }) => {
  const t = getTranslations(currentLocale);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => onNavigate(`/${currentLocale}`)}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <FileCheck className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Baltic<span className="text-blue-600">PDF</span>
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-200/60 rounded-full">
                Free 2026
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden md:block font-medium">
              LV • LT • ET • EN
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => onNavigate(`/${currentLocale}`)}
            className="hover:text-blue-600 transition-colors"
          >
            {t.nav.allTools}
          </button>
          <button
            onClick={() => onNavigate(`/${currentLocale}/merge-pdf`)}
            className="hover:text-blue-600 transition-colors"
          >
            {t.nav.merge}
          </button>
          <button
            onClick={() => onNavigate(`/${currentLocale}/compress-pdf`)}
            className="hover:text-blue-600 transition-colors"
          >
            {t.nav.compress}
          </button>
          <button
            onClick={() => onNavigate(`/${currentLocale}/pricing`)}
            className="hover:text-blue-600 transition-colors flex items-center gap-1 text-slate-700"
          >
            {t.nav.pricing}
          </button>
        </nav>

        {/* Actions & Language Switcher */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate(`/${currentLocale}/pricing`)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100/80 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>{t.nav.proUpgrade}</span>
          </button>

          <LanguageSwitcher
            currentLocale={currentLocale}
            onSelectLanguage={(newLocale) => {
              const currentPath = window.location.pathname;
              const parts = currentPath.split('/').filter(Boolean);
              if (parts.length > 0 && ['lv', 'lt', 'et', 'en'].includes(parts[0])) {
                parts[0] = newLocale;
                onNavigate('/' + parts.join('/'));
              } else {
                onNavigate(`/${newLocale}`);
              }
            }}
          />
        </div>
      </div>
    </header>
  );
};
