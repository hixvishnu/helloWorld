import { NextRequest, NextResponse } from 'next/server';
import { PDFProcessor } from '@/lib/pdf-processor';
import { AIExtractor } from '@/lib/ai-extractor';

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
    
    // If text is too large (>8k chars), try processing in chunks
    if (extractionResult.text.length > 8000) {
      console.log('Document is large, processing in chunks...');
      
      // Split the text into smaller chunks to avoid token limits
      const chunkSize = 5000; // Reduced from 10000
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
      
      // Process each chunk
      const allTransactions: any[] = [];
      let bankName: string | null = null;
      let accountNumber: string | null = null;
      let dateRange: { start: Date; end: Date; } | null = null;
      
      for (let i = 0; i < chunks.length; i++) {
        console.log(`Processing chunk ${i + 1}/${chunks.length}, length: ${chunks[i].length}`);
        try {
          const chunkResult = await AIExtractor.extractWithDeepSeek(
            { text: chunks[i] },
            apiKey
          );
          
          if (chunkResult.transactions) {
            allTransactions.push(...chunkResult.transactions);
          }
          
          // Use bank info from first chunk that has it
          if (!bankName && chunkResult.bankName) {
            bankName = chunkResult.bankName;
          }
          if (!accountNumber && chunkResult.accountNumber) {
            accountNumber = chunkResult.accountNumber;
          }
          if (!dateRange && chunkResult.dateRange) {
            dateRange = chunkResult.dateRange;
          }
        } catch (chunkError) {
          console.error(`Error processing chunk ${i + 1}:`, chunkError);
        }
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
