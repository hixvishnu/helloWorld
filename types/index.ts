export interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  balance?: number;
  type: 'debit' | 'credit';
  category?: string;
}

export interface ProcessingStatus {
  stage: 'idle' | 'uploading' | 'extracting' | 'processing' | 'completed' | 'error';
  progress: number;
  message: string;
  error?: string;
}

export interface FileUploadStatus {
  id: string;
  file: File;
  status: 'pending' | 'processing' | 'completed' | 'error';
  progress: number;
  error?: string;
  transactions?: Transaction[];
}

export interface ExtractionResult {
  text: string;
  confidence?: number;
  method: 'pdf-parse' | 'ocr';
}

export interface AIExtractionRequest {
  text: string;
  bankName?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface AIExtractionResponse {
  transactions: Transaction[];
  bankName?: string;
  accountNumber?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface ExportOptions {
  format: 'csv' | 'xlsx';
  dateRange?: {
    start: Date;
    end: Date;
  };
  includeBalance?: boolean;
  includeCategory?: boolean;
}