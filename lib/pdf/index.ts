/**
 * Utility functions for PDF security validation, processing stubs, and file type checking.
 */

export const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50MB

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validates uploaded file for PDF tools: size limit, MIME type, and buffer signature.
 */
export function validatePdfFile(file: {
  size: number;
  mimetype: string;
  buffer?: Buffer;
}): FileValidationResult {
  if (!file) {
    return { valid: false, error: 'No file provided.' };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds maximum limit of 50MB. (Your file: ${(file.size / (1024 * 1024)).toFixed(1)}MB)`,
    };
  }

  // Check MIME type
  const allowedMimeTypes = ['application/pdf', 'application/x-pdf'];
  if (!allowedMimeTypes.includes(file.mimetype.toLowerCase())) {
    return {
      valid: false,
      error: 'Invalid file format. Please upload a valid PDF document.',
    };
  }

  // Check magic bytes header (%PDF-) if buffer is available
  if (file.buffer && file.buffer.length >= 4) {
    const header = file.buffer.slice(0, 4).toString('utf-8');
    if (header !== '%PDF') {
      return {
        valid: false,
        error: 'File header corrupt or invalid PDF structure.',
      };
    }
  }

  return { valid: true };
}

/**
 * Utility helper to schedule automatic memory garbage collection hints or deletion logging
 */
export function cleanupBuffer(buffer: Buffer | null): void {
  if (buffer) {
    buffer.fill(0); // Wipe memory buffer for privacy security
  }
}
