import { NextRequest, NextResponse } from 'next/server';
import { PDFProcessor } from '@/lib/pdf-processor';
import { AIExtractor } from '@/lib/ai-extractor';
import { Transaction } from '@/types';

// Configure API route for long-running operations
export const maxDuration = 300; // 5 minutes
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Get API key from environment
    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured on server' },
        { status: 500 }
      );
    }

    // Extract text from PDF
    const extractionResult = await PDFProcessor.extractText(file);
    
    if (!extractionResult || !extractionResult.text || extractionResult.text.length < 50) {
      console.log('Extraction result:', extractionResult);
      return NextResponse.json(
        { 
          error: 'Unable to extract text from PDF. The file might be corrupted, password-protected, or image-based.',
          details: extractionResult ? `Text length: ${extractionResult.text.length}` : 'No extraction result'
        },
        { status: 400 }
      );
    }
    
    console.log('Successfully extracted text, length:', extractionResult.text.length);
    console.log('First 200 chars:', extractionResult.text.substring(0, 200));

    // Extract transactions using DeepSeek AI
    console.log('Sending text to AI, length:', extractionResult.text.length);
    
    let transactions;
    
    // If text is too large (>6k chars), try processing in chunks
    if (extractionResult.text.length > 6000) {
      console.log('Document is large, processing in chunks...');
      
      // Split the text into optimal chunks for better parallel processing
      const chunkSize = 4000; // Smaller chunks for faster processing
      const chunks = [];
      let currentChunk = '';
      const lines = extractionResult.text.split('\n');
      
      for (const line of lines) {
        if (currentChunk.length + line.length > chunkSize && currentChunk.length > 0) {
          chunks.push(currentChunk);
          currentChunk = line;
        } else {
          currentChunk += (currentChunk ? '\n' : '') + line;
        }
      }
      if (currentChunk) {
        chunks.push(currentChunk);
      }
      
      console.log(`Split into ${chunks.length} chunks`);
      
      // Process chunks with reduced concurrency for better reliability
      const concurrencyLimit = 2; // Process up to 2 chunks simultaneously to reduce API load
      const allTransactions: Transaction[] = [];
      let bankName: string | null = null;
      let accountNumber: string | null = null;
      let dateRange: { start: Date; end: Date; } | null = null;
      
      // Function to process a single chunk
      const processChunk = async (chunk: string, index: number) => {
        console.log(`Processing chunk ${index + 1}/${chunks.length}, length: ${chunk.length}`);
        try {
          const chunkResult = await AIExtractor.extractWithDeepSeek(
            { text: chunk },
            apiKey
          );
          
          console.log(`Chunk ${index + 1} completed successfully with ${chunkResult.transactions?.length || 0} transactions`);
          
          return {
            success: true,
            result: chunkResult,
            index
          };
        } catch (chunkError) {
          console.error(`Error processing chunk ${index + 1}:`, chunkError);
          return {
            success: false,
            error: chunkError,
            index
          };
        }
      };
      
      // Process chunks in batches with concurrency limit
      for (let i = 0; i < chunks.length; i += concurrencyLimit) {
        const batch = chunks.slice(i, i + concurrencyLimit);
        const batchPromises = batch.map((chunk, batchIndex) => 
          processChunk(chunk, i + batchIndex)
        );
        
        const batchResults = await Promise.allSettled(batchPromises);
        
        for (const result of batchResults) {
          if (result.status === 'fulfilled' && result.value.success) {
            const chunkResult = result.value.result;
            
            if (chunkResult && chunkResult.transactions) {
              allTransactions.push(...chunkResult.transactions);
            }
            
            // Use bank info from first chunk that has it
            if (chunkResult && !bankName && chunkResult.bankName) {
              bankName = chunkResult.bankName;
            }
            if (chunkResult && !accountNumber && chunkResult.accountNumber) {
              accountNumber = chunkResult.accountNumber;
            }
            if (chunkResult && !dateRange && chunkResult.dateRange) {
              dateRange = chunkResult.dateRange;
            }
          }
        }
        
        const processedChunks = Math.min(i + concurrencyLimit, chunks.length);
        const successfulChunks = batchResults.filter(r => r.status === 'fulfilled' && r.value.success).length;
        console.log(`Completed batch ${Math.floor(i/concurrencyLimit) + 1}/${Math.ceil(chunks.length/concurrencyLimit)} - processed ${processedChunks}/${chunks.length} chunks (${successfulChunks} successful), total transactions so far: ${allTransactions.length}`);
      }
      
      transactions = {
        transactions: allTransactions,
        bankName,
        accountNumber,
        dateRange
      };
      
      console.log(`Total transactions extracted: ${allTransactions.length}`);
    } else {
      // Process normally for smaller documents
      transactions = await AIExtractor.extractWithDeepSeek(
        { text: extractionResult.text },
        apiKey
      );
    }

    return NextResponse.json({
      success: true,
      extractionMethod: extractionResult.method,
      confidence: extractionResult.confidence,
      ...transactions
    });
  } catch (error) {
    console.error('Processing error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process PDF' },
      { status: 500 }
    );
  }
}
