import React from 'react';
import { SupportedLocale, ALL_TOOLS } from '../../types';
import { getToolFaqs } from '../../data/faqs';
import { ToolPageLayout } from '../../components/ToolPageLayout';

export const MergePdfPage: React.FC<{ currentLocale: SupportedLocale; onNavigate: (path: string) => void }> = ({ currentLocale, onNavigate }) => {
  const tool = ALL_TOOLS.find((t) => t.id === 'merge-pdf')!;
  const faqs = getToolFaqs('merge-pdf', currentLocale);
  return <ToolPageLayout tool={tool} currentLocale={currentLocale} onNavigate={onNavigate} faqs={faqs} />;
};
