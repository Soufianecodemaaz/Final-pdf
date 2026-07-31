import React from 'react';
import { SupportedLocale } from '../types';
import { getTranslations } from '../lib/i18n';
import { Check, Sparkles, Zap, ShieldCheck } from 'lucide-react';

interface PricingPageProps {
  currentLocale: SupportedLocale;
  onNavigate: (path: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({
  currentLocale,
  onNavigate,
}) => {
  const t = getTranslations(currentLocale);

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
          Transparent Pricing
        </span>

        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mt-4 mb-4">
          Simple, Fair Plans for Everyone
        </h1>

        <p className="text-base text-slate-600 max-w-2xl mx-auto mb-16">
          Enjoy 100% free access to all 10 core PDF tools during our launch period. Pro plans will unlock unlimited batch processing and ad-free experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {/* Free Tier */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs relative flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Free Tier
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1 mb-4">
                Starter
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-slate-900">$0</span>
                <span className="text-sm text-slate-500">/ forever</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-600 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Access to all 10 core PDF tools</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>50MB max file size limit</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Standard conversion speed</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Automatic memory deletion in 1 hr</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate(`/${currentLocale}`)}
              className="w-full py-3 text-sm font-semibold text-slate-800 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
            >
              Start Free
            </button>
          </div>

          {/* Pro Tools Tier ($5/mo) */}
          <div className="bg-white rounded-3xl border-2 border-blue-600 p-8 shadow-lg relative flex flex-col justify-between">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[11px] font-bold uppercase tracking-wider text-white bg-blue-600 px-3 py-1 rounded-full shadow-xs">
              Upcoming Pro
            </span>
            <div>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                Unlimited Tools
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1 mb-4">
                Pro Tools
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-slate-900">$5</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-600 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  <span>Everything in Starter</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  <span>Unlimited file sizes & batch processing</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  <span>Weekly new Pro tools (OCR, Electronic Signatures)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  <span>Priority processing engine</span>
                </li>
              </ul>
            </div>
            <button
              disabled
              className="w-full py-3 text-sm font-semibold text-slate-400 bg-slate-100 rounded-xl cursor-not-allowed text-center"
            >
              Coming Soon
            </button>
          </div>

          {/* Ad-Free Unlimited ($10/mo) */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs relative flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
                No-Ads + Pro
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1 mb-4">
                Unlimited Plus
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-slate-900">$10</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-600 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-600" />
                  <span>Everything in Pro Tools</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-600" />
                  <span>100% Ad-Free interface</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-600" />
                  <span>API access for automated PDF workflows</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-600" />
                  <span>Dedicated Baltic customer support</span>
                </li>
              </ul>
            </div>
            <button
              disabled
              className="w-full py-3 text-sm font-semibold text-slate-400 bg-slate-100 rounded-xl cursor-not-allowed text-center"
            >
              Coming Soon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
