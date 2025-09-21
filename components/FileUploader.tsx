"use client";

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { FileUploadStatus } from '@/types';

interface FileUploaderProps {
  files: FileUploadStatus[];
  onFilesAdded: (files: File[]) => void;
  onFileRemove: (id: string) => void;
  maxSize?: number;
}

export function FileUploader({ 
  files, 
  onFilesAdded, 
  onFileRemove, 
  maxSize = 10 * 1024 * 1024 // 10MB default
}: FileUploaderProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    onFilesAdded(acceptedFiles);
  }, [onFilesAdded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxSize,
    multiple: true
  });

  const getStatusColor = (status: FileUploadStatus['status']) => {
    switch (status) {
      case 'completed': return 'default';
      case 'processing': return 'secondary';
      case 'error': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-4">
      <Card
        {...getRootProps()}
        className={`p-8 border-2 border-dashed transition-colors cursor-pointer
          ${isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
          hover:border-primary hover:bg-primary/5`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <Upload className={`h-12 w-12 ${isDragActive ? 'text-primary' : 'text-muted-foreground'}`} />
          <div>
            <p className="text-lg font-medium">
              {isDragActive ? 'Drop your PDFs here' : 'Drag & drop PDF files here'}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              or click to browse files (max {Math.round(maxSize / 1024 / 1024)}MB per file)
            </p>
          </div>
        </div>
      </Card>

      {files.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold">Uploaded Files</h3>
          {files.map((fileStatus) => (
            <Card key={fileStatus.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate pr-4">
                        {fileStatus.file.name}
                      </p>
                      <Badge variant={getStatusColor(fileStatus.status)}>
                        {fileStatus.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {(fileStatus.file.size / 1024).toFixed(2)} KB
                    </p>
                    {fileStatus.status === 'processing' && (
                      <Progress value={fileStatus.progress} className="mt-2" />
                    )}
                    {fileStatus.error && (
                      <p className="text-xs text-destructive mt-1">{fileStatus.error}</p>
                    )}
                    {fileStatus.transactions && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {fileStatus.transactions.length} transactions found
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onFileRemove(fileStatus.id)}
                  disabled={fileStatus.status === 'processing'}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}