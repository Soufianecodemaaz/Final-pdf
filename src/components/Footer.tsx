import React from 'react';
import { SupportedLocale } from '../types';
import { getTranslations } from '../lib/i18n';
import { ShieldCheck, Heart, Lock } from 'lucide-react';

interface FooterProps {
  currentLocale: SupportedLocale;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLocale, onNavigate }) => {
  const t = getTranslations(currentLocale);

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                B
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Baltic<span className="text-blue-400">PDF</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.footer.aboutBaltic}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/50 border border-emerald-800/50 px-3 py-2 rounded-lg">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t.common.privacyNotice}</span>
            </div>
          </div>

          {/* Quick Tools */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t.nav.allTools}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/convert-pdf-to-word`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  PDF to Word
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/merge-pdf`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t.nav.merge}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/split-pdf`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t.nav.split}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/compress-pdf`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t.nav.compress}
                </button>
              </li>
            </ul>
          </div>

          {/* Security & Utilities */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Security & Utilities
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/protect-pdf`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  Protect PDF
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/unlock-pdf`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  Unlock PDF
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/rotate-pdf`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  Rotate PDF Pages
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/pdf-to-jpg`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  PDF to JPG
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Region */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Legal & Languages
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/privacy-policy`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t.footer.privacy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/terms`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t.footer.terms}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(`/${currentLocale}/pricing`)}
                  className="hover:text-blue-400 transition-colors"
                >
                  {t.footer.pricing}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} BalticPDF. {t.footer.rights}</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400">🇱🇻 Latvija</span>
            <span className="hover:text-slate-400">🇱🇹 Lietuva</span>
            <span className="hover:text-slate-400">🇪🇪 Eesti</span>
            <span className="hover:text-slate-400">🇬🇧 Global</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
