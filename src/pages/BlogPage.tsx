import React from 'react';
import { SupportedLocale } from '../types';
import { getTranslations } from '../lib/i18n';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';

interface BlogPageProps {
  currentLocale: SupportedLocale;
  onNavigate: (path: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  currentLocale,
  onNavigate,
}) => {
  const posts = [
    {
      title: 'How to Compress Large PDF Documents in Latvia, Lithuania & Estonia',
      date: 'July 28, 2026',
      excerpt:
        'A comprehensive guide to optimizing PDF file size for email attachments and government portal submissions in Baltic states.',
      slug: 'how-to-compress-large-pdf-baltics',
    },
    {
      title: 'Protecting Sensitive Business PDFs with Password Encryption',
      date: 'July 20, 2026',
      excerpt:
        'Learn how to secure financial reports and legal contracts with 256-bit AES PDF password protection.',
      slug: 'protecting-sensitive-pdfs',
    },
    {
      title: 'Why Server Memory Auto-Deletion Matters for GDPR Compliance',
      date: 'July 15, 2026',
      excerpt:
        'Understanding zero-storage policies and privacy protection when converting documents online.',
      slug: 'server-memory-auto-deletion-gdpr',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            BalticPDF Blog
          </h1>
        </div>
        <p className="text-sm text-slate-600 mb-10">
          Guides, privacy updates, and PDF optimization tips for users in Latvia, Lithuania, Estonia, and worldwide.
        </p>

        <div className="space-y-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>{post.date}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors mb-2">
                {post.title}
              </h2>
              <p className="text-sm text-slate-600 mb-4">{post.excerpt}</p>
              <div className="flex items-center gap-1 text-xs font-semibold text-blue-600">
                <span>Read article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
