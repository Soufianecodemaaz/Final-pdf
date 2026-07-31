import React from 'react';
import { SupportedLocale, ALL_TOOLS } from '../../types';
import { getToolFaqs } from '../../data/faqs';
import { ToolPageLayout } from '../../components/ToolPageLayout';

export const PdfToJpgPage: React.FC<{ currentLocale: SupportedLocale; onNavigate: (path: string) => void }> = ({ currentLocale, onNavigate }) => {
  const tool = ALL_TOOLS.find((t) => t.id === 'pdf-to-jpg')!;
  const faqs = getToolFaqs('pdf-to-jpg', currentLocale);
  return <ToolPageLayout tool={tool} currentLocale={currentLocale} onNavigate={onNavigate} faqs={faqs} />;
};
