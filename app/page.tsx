"use client";

import React, { useState, useCallback } from 'react';
import { FileUploader } from '@/components/FileUploader';
import { TransactionTable } from '@/components/TransactionTable';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Features } from '@/components/sections/Features';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { UseCases } from '@/components/sections/UseCases';
import { SocialProof } from '@/components/sections/SocialProof';
import { Pricing } from '@/components/sections/Pricing';
import { FAQ } from '@/components/sections/FAQ';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { FileSpreadsheet, FileText, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { FileUploadStatus, ProcessingStatus, Transaction, ExportOptions } from '@/types';
import { ExportUtils } from '@/lib/export-utils';

export default function Home() {
  const [files, setFiles] = useState<FileUploadStatus[]>([]);
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [processingStatus, setProcessingStatus] = useState<ProcessingStatus>({
    stage: 'idle',
    progress: 0,
    message: ''
  });
  const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null }>({ 
    start: null, 
    end: null 
  });

  const handleFilesAdded = useCallback((newFiles: File[]) => {
    const fileStatuses: FileUploadStatus[] = newFiles.map(file => ({
      id: `${Date.now()}-${file.name}`,
      file,
      status: 'pending',
      progress: 0
    }));
    setFiles(prev => [...prev, ...fileStatuses]);
    
    // Process files immediately
    fileStatuses.forEach(fileStatus => {
      processFile(fileStatus);
    });
  }, []);

  const processFile = async (fileStatus: FileUploadStatus) => {
    let progressInterval: NodeJS.Timeout | undefined;
    
    // Update file status to processing
    setFiles(prev => prev.map(f => 
      f.id === fileStatus.id ? { ...f, status: 'processing', progress: 20 } : f
    ));

    setProcessingStatus({
      stage: 'extracting',
      progress: 30,
      message: `Extracting text from ${fileStatus.file.name}...`
    });

    try {
      const formData = new FormData();
      formData.append('file', fileStatus.file);

      // Update progress
      setFiles(prev => prev.map(f => 
        f.id === fileStatus.id ? { ...f, progress: 50 } : f
      ));

      setProcessingStatus({
        stage: 'processing',
        progress: 60,
        message: 'Analyzing all transactions with AI using parallel processing (optimized for large documents)...'
      });
      
      // Update progress periodically
      progressInterval = setInterval(() => {
        setProcessingStatus(prev => ({
          ...prev,
          progress: Math.min(prev.progress + 5, 90)
        }));
      }, 2000);

      // Add timeout to prevent hanging requests - increased for large documents
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 300000); // 5 minute timeout for very large documents

      try {
        const response = await fetch('/api/process', {
          method: 'POST',
          body: formData,
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage = errorData.details 
          ? `${errorData.error}\n${errorData.details}`
          : errorData.error || 'Failed to process file';
        throw new Error(errorMessage);
      }

      const result = await response.json();
      
      // Clear progress interval
      if (progressInterval) clearInterval(progressInterval);
      
      // Update file status with results
      setFiles(prev => prev.map(f => 
        f.id === fileStatus.id ? { 
          ...f, 
          status: 'completed', 
          progress: 100,
          transactions: result.transactions 
        } : f
      ));

      // Add transactions to the main list
      setAllTransactions(prev => [...prev, ...result.transactions]);

      setProcessingStatus({
        stage: 'completed',
        progress: 100,
        message: `Successfully extracted ${result.transactions.length} transactions`
      });

      toast.success(`Processed ${fileStatus.file.name}`, {
        description: `Found ${result.transactions.length} transactions`
      });
      
      } catch (timeoutError) {
        if (timeoutError instanceof Error && timeoutError.name === 'AbortError') {
          throw new Error('Request timed out. The PDF processing is taking too long.');
        }
        throw timeoutError;
      }

    } catch (error) {
      console.error('Processing error:', error);
      
      // Clear progress interval if it exists
      if (progressInterval) {
        clearInterval(progressInterval);
      }
      
      setFiles(prev => prev.map(f => 
        f.id === fileStatus.id ? { 
          ...f, 
          status: 'error', 
          error: error instanceof Error ? error.message : 'Processing failed' 
        } : f
      ));

      setProcessingStatus({
        stage: 'error',
        progress: 0,
        message: 'Failed to process file',
        error: error instanceof Error ? error.message : 'Unknown error'
      });

      toast.error('Processing failed', {
        description: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  const handleFileRemove = (id: string) => {
    setFiles(prev => {
      const fileToRemove = prev.find(f => f.id === id);
      if (fileToRemove?.transactions) {
        // Remove transactions associated with this file
        const transactionIds = fileToRemove.transactions.map(t => t.id);
        setAllTransactions(prev => prev.filter(t => !transactionIds.includes(t.id)));
      }
      return prev.filter(f => f.id !== id);
    });
  };

  const handleExport = async (format: 'csv' | 'xlsx') => {
    if (allTransactions.length === 0) {
      toast.error('No transactions to export');
      return;
    }

    try {
      const exportOptions: ExportOptions = {
        format,
        dateRange: dateRange.start && dateRange.end ? { start: dateRange.start, end: dateRange.end } : undefined,
        includeBalance: true,
        includeCategory: true
      };

      if (format === 'csv') {
        const csv = ExportUtils.generateCSV(allTransactions, exportOptions);
        ExportUtils.downloadFile(csv, `transactions_${Date.now()}.csv`, 'csv');
        toast.success('CSV file downloaded successfully');
      } else {
        const excel = ExportUtils.generateExcel(allTransactions, exportOptions);
        ExportUtils.downloadFile(excel, `transactions_${Date.now()}.xlsx`, 'xlsx');
        toast.success('Excel file downloaded successfully');
      }
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export file');
    }
  };


  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster position="top-right" />
      
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Upload Section */}
          <Card className="p-6" data-upload-section>
            <h2 className="text-xl font-semibold mb-4">Upload Bank Statements</h2>
            <FileUploader
              files={files}
              onFilesAdded={handleFilesAdded}
              onFileRemove={handleFileRemove}
            />
          </Card>

          {/* Processing Status */}
          {processingStatus.stage !== 'idle' && (
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Processing Status</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  {processingStatus.stage === 'processing' && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  {processingStatus.stage === 'completed' && (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  )}
                  {processingStatus.stage === 'error' && (
                    <AlertCircle className="h-4 w-4 text-red-600" />
                  )}
                  <span className="text-sm">{processingStatus.message}</span>
                </div>
                {processingStatus.stage !== 'error' && (
                  <Progress value={processingStatus.progress} />
                )}
                {processingStatus.error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{processingStatus.error}</AlertDescription>
                  </Alert>
                )}
              </div>
            </Card>
          )}

          {/* Results Section */}
          {allTransactions.length > 0 && (
            <Card className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Extracted Transactions</h2>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleExport('csv')}
                    variant="outline"
                    className="gap-2"
                  >
                    <FileText className="h-4 w-4" />
                    Export CSV
                  </Button>
                  <Button
                    onClick={() => handleExport('xlsx')}
                    className="gap-2"
                  >
                    <FileSpreadsheet className="h-4 w-4" />
                    Export Excel
                  </Button>
                </div>
              </div>
              <TransactionTable 
                transactions={allTransactions}
                onDateRangeChange={(start, end) => setDateRange({ start, end })}
              />
            </Card>
          )}
        </div>
      </main>
      
      {/* Landing Page Sections */}
      <Features />
      <HowItWorks />
      <UseCases />
      <SocialProof />
      <Pricing />
      <FAQ />
      
      <Footer />
    </div>
  );
}
