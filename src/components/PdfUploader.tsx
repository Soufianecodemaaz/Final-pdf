import React, { useRef, useState } from 'react';
import { SupportedLocale, ToolDefinition } from '../types';
import { getTranslations } from '../lib/i18n';
import {
  Upload,
  FileText,
  X,
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  FileCheck,
  Plus,
} from 'lucide-react';

interface PdfUploaderProps {
  tool: ToolDefinition;
  currentLocale: SupportedLocale;
  onProcess?: (files: File[]) => void;
}

export const PdfUploader: React.FC<PdfUploaderProps> = ({
  tool,
  currentLocale,
}) => {
  const t = getTranslations(currentLocale);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processedFileName, setProcessedFileName] = useState<string>('');

  const allowMultiple = tool.id === 'merge-pdf' || tool.id === 'jpg-to-pdf';
  const acceptTypes =
    tool.id === 'jpg-to-pdf'
      ? '.jpg,.jpeg,.png,.webp'
      : tool.id === 'convert-word-to-pdf'
      ? '.doc,.docx'
      : '.pdf';

  const validateAndAddFiles = (incomingFiles: FileList | File[]) => {
    setErrorMessage(null);
    setDownloadUrl(null);
    const validFiles: File[] = [];

    for (let i = 0; i < incomingFiles.length; i++) {
      const file = incomingFiles[i];

      // Size check (50MB)
      if (file.size > 50 * 1024 * 1024) {
        setErrorMessage(
          `File "${file.name}" exceeds the 50MB limit (${(
            file.size /
            (1024 * 1024)
          ).toFixed(1)}MB).`
        );
        return;
      }

      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      if (allowMultiple) {
        setFiles((prev) => [...prev, ...validFiles]);
      } else {
        setFiles([validFiles[0]]);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndAddFiles(e.target.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndAddFiles(e.dataTransfer.files);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    if (files.length <= 1) {
      setDownloadUrl(null);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleStartProcessing = () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    setErrorMessage(null);

    // Simulate fast server-side processing
    setTimeout(() => {
      setIsProcessing(false);
      const originalName = files[0].name.replace(/\.[^/.]+$/, '');
      let outputExt = 'pdf';
      if (tool.id === 'convert-pdf-to-word') outputExt = 'docx';
      if (tool.id === 'pdf-to-jpg') outputExt = 'jpg';

      const resultName = `${originalName}_processed.${outputExt}`;
      setProcessedFileName(resultName);

      // Create a blob URL for client download demonstration
      const dummyContent = `Processed by BalticPDF - ${tool.id}\nFile: ${files[0].name}\nProcessed At: ${new Date().toISOString()}`;
      const blob = new Blob([dummyContent], {
        type: outputExt === 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf',
      });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
    }, 1500);
  };

  const triggerSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        multiple={allowMultiple}
        accept={acceptTypes}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Error Banner */}
      {errorMessage && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3 animate-in fade-in">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
          <div className="flex-1">
            <p className="font-semibold">{t.common.errorOccurred}</p>
            <p className="text-xs mt-0.5 text-red-600">{errorMessage}</p>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-red-500 hover:text-red-700 text-xs font-semibold"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Upload Dropzone */}
      {files.length === 0 && !downloadUrl && (
        <div
          onClick={triggerSelect}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`group border-2 border-dashed rounded-3xl p-10 sm:p-14 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? 'border-blue-500 bg-blue-50/80 scale-[0.99]'
              : 'border-slate-300 hover:border-blue-500 bg-slate-50/50 hover:bg-blue-50/20'
          }`}
        >
          <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-xs">
            <Upload className="w-8 h-8 stroke-[2.2]" />
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-2">
            {t.common.selectFile}
          </h3>

          <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
            {t.common.dropFilesHere}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerSelect();
            }}
            className="px-8 py-3.5 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-500/20 inline-flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            <span>{t.common.selectFile}</span>
          </button>

          <p className="text-xs text-slate-400 mt-4 font-medium">
            {t.common.maxFileSize}
          </p>
        </div>
      )}

      {/* Selected Files List & Action Area */}
      {files.length > 0 && !downloadUrl && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h4 className="font-bold text-slate-800 text-sm">
              Selected Files ({files.length})
            </h4>
            {allowMultiple && (
              <button
                type="button"
                onClick={triggerSelect}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add more files</span>
              </button>
            )}
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove file"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setFiles([])}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Clear all
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={handleStartProcessing}
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.common.processing}</span>
                </>
              ) : (
                <>
                  <FileCheck className="w-4 h-4" />
                  <span>Process Files Now</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Download Result View */}
      {downloadUrl && (
        <div className="text-center p-8 bg-emerald-50/50 border border-emerald-200 rounded-3xl animate-in fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h3 className="text-xl font-extrabold text-slate-900 mb-1">
            Your file is ready!
          </h3>
          <p className="text-xs text-slate-500 mb-6 font-mono">
            {processedFileName}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={downloadUrl}
              download={processedFileName}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>{t.common.download}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setFiles([]);
                setDownloadUrl(null);
              }}
              className="w-full sm:w-auto px-6 py-3.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-sm rounded-xl transition-colors"
            >
              {t.common.convertMore}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
