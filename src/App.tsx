import React, { useState, useEffect } from 'react';
import { parseUrlPath } from './lib/i18n';
import { SupportedLocale } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import { BlogPage } from './pages/BlogPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

// Tools Pages
import { ConvertPdfToWordPage } from './pages/tools/ConvertPdfToWordPage';
import { ConvertWordToPdfPage } from './pages/tools/ConvertWordToPdfPage';
import { MergePdfPage } from './pages/tools/MergePdfPage';
import { SplitPdfPage } from './pages/tools/SplitPdfPage';
import { CompressPdfPage } from './pages/tools/CompressPdfPage';
import { PdfToJpgPage } from './pages/tools/PdfToJpgPage';
import { JpgToPdfPage } from './pages/tools/JpgToPdfPage';
import { RotatePdfPage } from './pages/tools/RotatePdfPage';
import { UnlockPdfPage } from './pages/tools/UnlockPdfPage';
import { ProtectPdfPage } from './pages/tools/ProtectPdfPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(
    typeof window !== 'undefined' ? window.location.pathname : '/en'
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { locale, slug } = parseUrlPath(currentPath);

  const renderContent = () => {
    switch (slug) {
      case 'convert-pdf-to-word':
        return <ConvertPdfToWordPage currentLocale={locale} onNavigate={navigate} />;
      case 'convert-word-to-pdf':
        return <ConvertWordToPdfPage currentLocale={locale} onNavigate={navigate} />;
      case 'merge-pdf':
        return <MergePdfPage currentLocale={locale} onNavigate={navigate} />;
      case 'split-pdf':
        return <SplitPdfPage currentLocale={locale} onNavigate={navigate} />;
      case 'compress-pdf':
        return <CompressPdfPage currentLocale={locale} onNavigate={navigate} />;
      case 'pdf-to-jpg':
        return <PdfToJpgPage currentLocale={locale} onNavigate={navigate} />;
      case 'jpg-to-pdf':
        return <JpgToPdfPage currentLocale={locale} onNavigate={navigate} />;
      case 'rotate-pdf':
        return <RotatePdfPage currentLocale={locale} onNavigate={navigate} />;
      case 'unlock-pdf':
        return <UnlockPdfPage currentLocale={locale} onNavigate={navigate} />;
      case 'protect-pdf':
        return <ProtectPdfPage currentLocale={locale} onNavigate={navigate} />;
      case 'pricing':
        return <PricingPage currentLocale={locale} onNavigate={navigate} />;
      case 'blog':
        return <BlogPage currentLocale={locale} onNavigate={navigate} />;
      case 'privacy-policy':
        return <PrivacyPolicyPage currentLocale={locale} />;
      case 'terms':
        return <TermsPage currentLocale={locale} />;
      case '':
      default:
        return <HomePage currentLocale={locale} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
      <Header currentLocale={locale} onNavigate={navigate} />
      <main className="flex-1">{renderContent()}</main>
      <Footer currentLocale={locale} onNavigate={navigate} />
    </div>
  );
}
