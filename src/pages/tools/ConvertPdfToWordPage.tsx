import React from 'react';
import { SupportedLocale, ALL_TOOLS } from '../../types';
import { getToolFaqs } from '../../data/faqs';
import { ToolPageLayout } from '../../components/ToolPageLayout';

interface ToolPageProps {
  currentLocale: SupportedLocale;
  onNavigate: (path: string) => void;
}

export const ConvertPdfToWordPage: React.FC<ToolPageProps> = ({
  currentLocale,
  onNavigate,
}) => {
  const tool = ALL_TOOLS.find((t) => t.id === 'convert-pdf-to-word')!;
  const faqs = getToolFaqs('convert-pdf-to-word', currentLocale);

  return (
    <ToolPageLayout
      tool={tool}
      currentLocale={currentLocale}
      onNavigate={onNavigate}
      faqs={faqs}
    />
  );
};
