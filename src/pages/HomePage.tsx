import React, { useState } from 'react';
import { SupportedLocale, ALL_TOOLS, ToolDefinition } from '../types';
import { getTranslations } from '../lib/i18n';
import { ToolCard } from '../components/ToolCard';
import {
  Search,
  Zap,
  ShieldCheck,
  Globe2,
  Lock,
  Sparkles,
  CheckCircle,
  FileCheck,
  ArrowRight,
} from 'lucide-react';

interface HomePageProps {
  currentLocale: SupportedLocale;
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentLocale,
  onNavigate,
}) => {
  const t = getTranslations(currentLocale);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Convert', 'Organize', 'Optimize', 'Security'];

  const filteredTools = ALL_TOOLS.filter((tool) => {
    const toolData = t.tools[tool.key as keyof typeof t.tools] || {
      title: '',
      shortDesc: '',
    };
    const matchesSearch =
      toolData.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      toolData.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || tool.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-slate-50 pt-16 pb-20 border-b border-slate-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 border border-blue-200 text-blue-800 text-xs font-semibold mb-6 shadow-2xs">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>{t.common.freeBadge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            {t.hero.title}
          </h1>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t.hero.subtitle}
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative mb-8">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-300 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-all"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Tools Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {t.nav.allTools} ({filteredTools.length})
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select an online PDF tool to begin processing instantly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              currentLocale={currentLocale}
              onClick={(slug) => onNavigate(`/${currentLocale}/${slug}`)}
            />
          ))}
        </div>
      </section>

      {/* Features & Security Trust Banner */}
      <section className="bg-white border-y border-slate-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              {t.common.featuresTitle}
            </h2>
            <p className="text-sm text-slate-600">
              Designed with user privacy, speed, and simplicity at the core.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Server Memory Cleanup
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                All files uploaded to BalticPDF are held strictly in temporary RAM during processing and erased immediately after download or within 1 hour.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Ultra-Fast Performance
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Powered by native C++ WASM engines and lightweight servers guaranteeing PDF conversions in under 2 seconds.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Native Baltic Support
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Full localized interfaces in Latvian (LV), Lithuanian (LT), Estonian (ET), and English (EN) with regional GDPR compliance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
