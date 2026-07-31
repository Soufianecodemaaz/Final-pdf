import React from 'react';
import { ToolDefinition, SupportedLocale } from '../types';
import { getTranslations } from '../lib/i18n';
import {
  FileText,
  FileCode,
  Layers,
  Scissors,
  Minimize2,
  Image as ImageIcon,
  FileImage,
  RotateCw,
  Unlock,
  Lock,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface ToolCardProps {
  tool: ToolDefinition;
  currentLocale: SupportedLocale;
  onClick: (slug: string) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  currentLocale,
  onClick,
}) => {
  const t = getTranslations(currentLocale);
  const toolData = t.tools[tool.key as keyof typeof t.tools] || {
    title: tool.id,
    shortDesc: 'PDF tool',
    badge: 'Free',
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText':
        return <FileText className="w-6 h-6 text-blue-600" />;
      case 'FileCode':
        return <FileCode className="w-6 h-6 text-indigo-600" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-sky-600" />;
      case 'Scissors':
        return <Scissors className="w-6 h-6 text-amber-600" />;
      case 'Minimize2':
        return <Minimize2 className="w-6 h-6 text-emerald-600" />;
      case 'Image':
        return <ImageIcon className="w-6 h-6 text-teal-600" />;
      case 'FileImage':
        return <FileImage className="w-6 h-6 text-purple-600" />;
      case 'RotateCw':
        return <RotateCw className="w-6 h-6 text-orange-600" />;
      case 'Unlock':
        return <Unlock className="w-6 h-6 text-red-600" />;
      case 'Lock':
        return <Lock className="w-6 h-6 text-violet-600" />;
      default:
        return <FileText className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div
      onClick={() => onClick(tool.slug)}
      className="group relative bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-lg hover:border-blue-300 transition-all duration-200 cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
            {getIcon(tool.iconName)}
          </div>
          {toolData.badge && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-50 border border-blue-200/60 px-2.5 py-0.5 rounded-full">
              {toolData.badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
          {toolData.title}
        </h3>

        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
          {toolData.shortDesc}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:translate-x-1 transition-transform">
        <span>Open Tool</span>
        <ArrowRight className="w-4 h-4 text-blue-600" />
      </div>
    </div>
  );
};
