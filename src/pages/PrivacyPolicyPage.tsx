import React from 'react';
import { SupportedLocale } from '../types';

export const PrivacyPolicyPage: React.FC<{ currentLocale: SupportedLocale }> = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white p-8 sm:p-12 rounded-3xl border border-slate-200">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-6">
          Privacy Policy
        </h1>
        <div className="prose prose-slate text-sm space-y-4 text-slate-700 leading-relaxed">
          <p>
            <strong>Last updated: July 2026</strong>
          </p>
          <p>
            BalticPDF ("we", "our", or "us") operates the free online PDF tools platform for users in Latvia, Lithuania, Estonia, and globally. We are deeply committed to protecting your privacy and security under GDPR guidelines.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-4">
            1. Zero Storage Policy
          </h2>
          <p>
            We do NOT store or retain your uploaded files permanently. All PDF files uploaded to our servers are processed strictly in isolated temporary memory and deleted immediately after you complete your download, or automatically within a maximum limit of 60 minutes.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-4">
            2. Data Security & Encryption
          </h2>
          <p>
            All file transfers between your browser and BalticPDF servers are encrypted using high-grade TLS/SSL protocols. We do not inspect, index, or share the contents of your PDF files with any third parties.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-4">
            3. Analytics & Cookies
          </h2>
          <p>
            We collect minimal, anonymous usage metrics (such as tool usage counts and language preferences) strictly to improve our platform performance and user experience.
          </p>
        </div>
      </div>
    </div>
  );
};
