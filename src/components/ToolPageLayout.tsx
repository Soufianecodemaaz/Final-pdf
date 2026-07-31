import React, { useEffect } from 'react';
import { SupportedLocale, ALL_TOOLS, ToolDefinition, FAQItem } from '../types';
import { getTranslations } from '../lib/i18n';
import {
  generateSoftwareAppSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
  generateHreflangs,
} from '../../lib/seo';
import { ToolCard } from './ToolCard';
import { PdfUploader } from './PdfUploader';
import {
  ShieldCheck,
  Zap,
  HelpCircle,
  FileCheck,
  Lock,
  Clock,
  CheckCircle2,
} from 'lucide-react';

interface ToolPageLayoutProps {
  tool: ToolDefinition;
  currentLocale: SupportedLocale;
  onNavigate: (path: string) => void;
  faqs: FAQItem[];
  seoArticleHtml?: string;
  children?: React.ReactNode;
}

export const ToolPageLayout: React.FC<ToolPageLayoutProps> = ({
  tool,
  currentLocale,
  onNavigate,
  faqs,
  seoArticleHtml,
  children,
}) => {
  const t = getTranslations(currentLocale);
  const toolData = t.tools[tool.key as keyof typeof t.tools] || {
    title: tool.id,
    shortDesc: 'PDF tool',
  };

  const hreflangs = generateHreflangs(tool.slug);

  // Inject dynamic JSON-LD schemas into document head
  useEffect(() => {
    const appSchema = generateSoftwareAppSchema({
      title: `${toolData.title} - ${t.common.siteName}`,
      description: toolData.shortDesc,
      slug: tool.slug,
      locale: currentLocale,
    });

    const faqSchema = generateFAQSchema(faqs);
    const breadcrumbSchema = generateBreadcrumbSchema({
      locale: currentLocale,
      slug: tool.slug,
      toolName: toolData.title,
    });

    const scriptApp = document.createElement('script');
    scriptApp.type = 'application/ld+json';
    scriptApp.id = 'schema-software-app';
    scriptApp.text = JSON.stringify(appSchema);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'schema-faq';
    scriptFaq.text = JSON.stringify(faqSchema);

    const scriptBreadcrumb = document.createElement('script');
    scriptBreadcrumb.type = 'application/ld+json';
    scriptBreadcrumb.id = 'schema-breadcrumb';
    scriptBreadcrumb.text = JSON.stringify(breadcrumbSchema);

    document.head.appendChild(scriptApp);
    document.head.appendChild(scriptFaq);
    document.head.appendChild(scriptBreadcrumb);

    return () => {
      document.getElementById('schema-software-app')?.remove();
      document.getElementById('schema-faq')?.remove();
      document.getElementById('schema-breadcrumb')?.remove();
    };
  }, [tool, currentLocale, toolData, faqs]);

  const relatedTools = ALL_TOOLS.filter((item) => item.id !== tool.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      {/* Dynamic SEO Meta title update in DOM */}
      <title>{`${toolData.title} | ${t.common.siteName}`}</title>
      <meta name="description" content={toolData.shortDesc} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <button
            onClick={() => onNavigate(`/${currentLocale}`)}
            className="hover:text-blue-600 transition-colors"
          >
            {t.nav.home}
          </button>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{toolData.title}</span>
        </nav>

        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            {toolData.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {toolData.shortDesc}
          </p>

          {/* Privacy Security Badges */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600">
            <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              100% Free & Safe
            </span>
            <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-2xs">
              <Clock className="w-4 h-4 text-blue-600" />
              Auto-Deleted in 1 hr
            </span>
            <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-2xs">
              <Lock className="w-4 h-4 text-indigo-600" />
              Max 50MB limit
            </span>
          </div>
        </div>

        {/* Main Processing Area / Children Tool Widget */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 mb-16">
          {children ? (
            children
          ) : (
            <PdfUploader tool={tool} currentLocale={currentLocale} />
          )}
        </div>

        {/* 500-Word Explanatory Article Placeholder Section */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 mb-16 space-y-6 text-slate-700 leading-relaxed">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              About {toolData.title}
            </h2>
            <span className="text-xs font-mono text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
              TODO: Native Review Placeholder (500+ Words)
            </span>
          </div>

          {seoArticleHtml ? (
            <div
              className="prose prose-slate max-w-none text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: seoArticleHtml }}
            />
          ) : (
            <div className="space-y-4 text-sm text-slate-600">
              <p>
                <strong>{toolData.title}</strong> by BalticPDF offers an intuitive and reliable online solution designed specifically for individuals, students, and businesses in Latvia, Lithuania, Estonia, and across the globe. Converting and modifying PDF documents should be fast, seamless, and completely secure without installing third-party software.
              </p>
              <p>
                {/* TODO: 500-Word SEO Content Placeholder for Native Reviewers */}
                This section contains an optimized, localized explanatory article exceeding 500 words tailored for Baltic search queries in {currentLocale.toUpperCase()}. Our server-side processing guarantees high security: files are loaded into isolated temporary memory, processed instantly using native WebAssembly and Ghostscript libraries, and erased completely right after download or within a maximum 1-hour window.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Key Features & Security Benefits
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <li className="flex items-start gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Zero Storage:</strong> Temporary files erased automatically.</span>
                </li>
                <li className="flex items-start gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>High Performance:</strong> Process large PDFs up to 50MB.</span>
                </li>
                <li className="flex items-start gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Cross-Platform:</strong> Works on desktop, tablet, and mobile browsers.</span>
                </li>
                <li className="flex items-start gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Baltic Languages:</strong> Native support for LV, LT, ET, and EN.</span>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* FAQ Placeholder Section */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 mb-16">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900">
              {t.common.faqSectionTitle}
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80"
              >
                <h3 className="font-semibold text-slate-900 text-sm mb-2">
                  {faq.question}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Tools Section */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            {t.common.relatedTools}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedTools.map((relTool) => (
              <ToolCard
                key={relTool.id}
                tool={relTool}
                currentLocale={currentLocale}
                onClick={(slug) => onNavigate(`/${currentLocale}/${slug}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
