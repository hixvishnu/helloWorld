import { ExtractionResult } from '@/types';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const PDFParser = require('pdf2json');

export class PDFProcessor {
  private static async extractTextFromPDF(buffer: Buffer): Promise<ExtractionResult | null> {
    return new Promise((resolve) => {
      try {
        const pdfParser = new PDFParser();

        pdfParser.on('pdfParser_dataError', (errData: { parserError: string }) => {
          console.error('PDF Parser Error:', errData.parserError);
          resolve(null);
        });

        pdfParser.on('pdfParser_dataReady', (pdfData: { Pages?: Array<{ Texts?: Array<{ R?: Array<{ T?: string }> }> }> }) => {
          try {
            // Extract text from all pages
            let fullText = '';
            
            if (pdfData && pdfData.Pages) {
              pdfData.Pages.forEach((page) => {
                if (page.Texts) {
                  page.Texts.forEach((textItem) => {
                    if (textItem.R && textItem.R[0] && textItem.R[0].T) {
                      // Decode the text (pdf2json encodes text)
                      const decodedText = decodeURIComponent(textItem.R[0].T);
                      fullText += decodedText + ' ';
                    }
                  });
                  fullText += '\n';
                }
              });
            }

            const text = fullText.trim();
            console.log('Extracted text length:', text.length);
            console.log('First 500 characters:', text.substring(0, 500));
            
            if (text.length < 50) {
              resolve(null);
              return;
            }

            resolve({
              text,
              confidence: 1.0,
              method: 'pdf-parse'
            });
          } catch (error) {
            console.error('Text extraction error:', error);
            resolve(null);
          }
        });

        // Parse the PDF buffer
        pdfParser.parseBuffer(buffer);
      } catch (error) {
        console.error('PDF processing error:', error);
        resolve(null);
      }
    });
  }

  public static async extractText(
    file: File,
    onProgress?: (progress: number) => void
  ): Promise<ExtractionResult> {
    const buffer = await file.arrayBuffer();
    const bufferData = Buffer.from(buffer);
    
    // Update progress
    onProgress?.(20);
    
    // Try PDF extraction
    const pdfResult = await this.extractTextFromPDF(bufferData);
    
    onProgress?.(80);
    
    if (pdfResult && pdfResult.text.length > 100) {
      onProgress?.(100);
      return pdfResult;
    }
    
    // If no text extracted, return error message
    onProgress?.(100);
    return {
      text: 'Unable to extract text from PDF. The file might be scanned or image-based. OCR functionality is currently not available.',
      confidence: 0,
      method: 'pdf-parse'
    };
  }

  public static validatePDF(file: File): { valid: boolean; error?: string } {
    if (file.type !== 'application/pdf') {
      return { valid: false, error: 'File must be a PDF' };
    }
    
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return { valid: false, error: 'File size must be less than 10MB' };
    }
    
    return { valid: true };
  }
}