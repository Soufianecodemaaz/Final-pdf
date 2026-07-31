import React from 'react';
import { SupportedLocale } from '../types';

export const TermsPage: React.FC<{ currentLocale: SupportedLocale }> = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white p-8 sm:p-12 rounded-3xl border border-slate-200">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-6">
          Terms of Service
        </h1>
        <div className="prose prose-slate text-sm space-y-4 text-slate-700 leading-relaxed">
          <p>
            <strong>Last updated: July 2026</strong>
          </p>
          <p>
            By using BalticPDF services, you agree to comply with and be bound by the following terms and conditions.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-4">
            1. Acceptable Use
          </h2>
          <p>
            You agree not to upload files containing malware, illegal material, or content that infringes upon third-party intellectual property rights.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-4">
            2. Service Availability
          </h2>
          <p>
            BalticPDF provides its tools on an "as-is" and "as-available" basis. While we strive for 99.9% uptime, we do not guarantee uninterrupted availability.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-4">
            3. Limitation of Liability
          </h2>
          <p>
            BalticPDF shall not be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our PDF tools.
          </p>
        </div>
      </div>
    </div>
  );
};
