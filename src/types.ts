export type SupportedLocale = 'lv' | 'lt' | 'et' | 'en';

export interface ToolDefinition {
  id: string;
  slug: string;
  key: string;
  iconName: string;
  category: 'Convert' | 'Organize' | 'Optimize' | 'Security';
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LanguageOption {
  code: SupportedLocale;
  name: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'lv', name: 'Latvian', nativeName: 'Latviešu', flag: '🇱🇻' },
  { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių', flag: '🇱🇹' },
  { code: 'et', name: 'Estonian', nativeName: 'Eesti', flag: '🇪🇪' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
];

export const ALL_TOOLS: ToolDefinition[] = [
  {
    id: 'convert-pdf-to-word',
    slug: 'convert-pdf-to-word',
    key: 'convertPdfToWord',
    iconName: 'FileText',
    category: 'Convert',
    isPopular: true,
  },
  {
    id: 'convert-word-to-pdf',
    slug: 'convert-word-to-pdf',
    key: 'convertWordToPdf',
    iconName: 'FileCode',
    category: 'Convert',
    isPopular: false,
  },
  {
    id: 'merge-pdf',
    slug: 'merge-pdf',
    key: 'mergePdf',
    iconName: 'Layers',
    category: 'Organize',
    isPopular: true,
  },
  {
    id: 'split-pdf',
    slug: 'split-pdf',
    key: 'splitPdf',
    iconName: 'Scissors',
    category: 'Organize',
    isPopular: true,
  },
  {
    id: 'compress-pdf',
    slug: 'compress-pdf',
    key: 'compressPdf',
    iconName: 'Minimize2',
    category: 'Optimize',
    isPopular: true,
  },
  {
    id: 'pdf-to-jpg',
    slug: 'pdf-to-jpg',
    key: 'pdfToJpg',
    iconName: 'Image',
    category: 'Convert',
    isPopular: false,
  },
  {
    id: 'jpg-to-pdf',
    slug: 'jpg-to-pdf',
    key: 'jpgToPdf',
    iconName: 'FileImage',
    category: 'Convert',
    isPopular: false,
  },
  {
    id: 'rotate-pdf',
    slug: 'rotate-pdf',
    key: 'rotatePdf',
    iconName: 'RotateCw',
    category: 'Organize',
    isPopular: false,
  },
  {
    id: 'unlock-pdf',
    slug: 'unlock-pdf',
    key: 'unlockPdf',
    iconName: 'Unlock',
    category: 'Security',
    isPopular: false,
  },
  {
    id: 'protect-pdf',
    slug: 'protect-pdf',
    key: 'protectPdf',
    iconName: 'Lock',
    category: 'Security',
    isPopular: false,
  },
];
