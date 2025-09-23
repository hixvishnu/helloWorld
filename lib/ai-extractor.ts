import OpenAI from 'openai';
import { AIExtractionRequest, AIExtractionResponse, Transaction } from '@/types';

const SYSTEM_PROMPT = `You are an expert at extracting transaction data from bank statements. 
Extract ALL transactions from the bank statement and return them in a structured JSON format.
Each transaction should include: date (YYYY-MM-DD format), description, amount (absolute value), balance (if available), and type (debit/credit).
Detect the bank name and date range if possible.
Be very careful with amounts - negative amounts or amounts in debit columns are debits, positive or credit column amounts are credits.
Do not skip any transactions. Process the entire document.
Always return valid JSON in the exact format requested.`;

export class AIExtractor {
  private openai: OpenAI;

  constructor(apiKey: string) {
    this.openai = new OpenAI({
      apiKey: apiKey,
      dangerouslyAllowBrowser: true // For client-side usage
    });
  }

  async extractTransactions(request: AIExtractionRequest): Promise<AIExtractionResponse> {
    try {
      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { 
            role: "user", 
            content: `Extract all transaction data from this bank statement text. Return the data as JSON.
            
Bank Statement Text:
${request.text}

Return format:
{
  "bankName": "detected bank name or null",
  "accountNumber": "detected account number or null",
  "dateRange": {
    "start": "YYYY-MM-DD",
    "end": "YYYY-MM-DD"
  },
  "transactions": [
    {
      "date": "YYYY-MM-DD",
      "description": "transaction description",
      "amount": numeric_value,
      "balance": numeric_value_or_null,
      "type": "debit" or "credit",
      "category": "suggested category or null"
    }
  ]
}`
          }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }
      });

      const response = JSON.parse(completion.choices[0].message.content || '{}');
      
      // Transform the response to match our types
      const transactions: Transaction[] = response.transactions.map((t: {
        date: string;
        description: string;
        amount: number;
        balance?: number;
        type: string;
        category?: string;
      }, index: number) => ({
        id: `${Date.now()}-${index}`,
        date: new Date(t.date),
        description: t.description,
        amount: Math.abs(t.amount),
        balance: t.balance,
        type: t.type as 'debit' | 'credit',
        category: t.category
      }));

      return {
        transactions,
        bankName: response.bankName,
        accountNumber: response.accountNumber,
        dateRange: response.dateRange ? {
          start: new Date(response.dateRange.start),
          end: new Date(response.dateRange.end)
        } : undefined
      };
    } catch (error) {
      console.error('AI extraction error:', error);
      throw new Error('Failed to extract transactions using AI');
    }
  }

  // Alternative implementation using DeepSeek API with retry logic
  static async extractWithDeepSeek(
    request: AIExtractionRequest,
    apiKey: string,
    baseURL: string = 'https://api.deepseek.com/v1',
    retries: number = 2
  ): Promise<AIExtractionResponse> {
    const openai = new OpenAI({
      apiKey,
      baseURL,
      dangerouslyAllowBrowser: false // Server-side only
    });

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        if (attempt > 0) {
          console.log(`Retry attempt ${attempt} for chunk processing...`);
          // Add delay between retries
          await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        }
      const completion = await openai.chat.completions.create({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { 
            role: "user", 
            content: `Extract ALL transaction data from this bank statement text. Do not skip any transactions. Return the complete data as valid JSON.
            
Bank Statement Text:
${request.text}

IMPORTANT: Extract EVERY transaction found in the document, no matter how many there are.

Return format:
{
  "bankName": "detected bank name or null",
  "accountNumber": "detected account number or null",
  "dateRange": {
    "start": "YYYY-MM-DD",
    "end": "YYYY-MM-DD"
  },
  "transactions": [
    {
      "date": "YYYY-MM-DD",
      "description": "transaction description",
      "amount": numeric_value,
      "balance": numeric_value_or_null,
      "type": "debit" or "credit",
      "category": "suggested category or null"
    }
  ]
}`
          }
        ],
        temperature: 0.1,
        max_tokens: 4096 // Increased token limit for better responses
      }, {
        timeout: 60000 // 60 second timeout per API call for large chunks
      });

      let content = completion.choices[0].message.content || '';
      console.log('Raw DeepSeek response length:', content.length);
      
      // Remove markdown code block if present
      if (content.includes('```json')) {
        content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      }
      
      // Try to parse the cleaned JSON
      let response;
      try {
        response = JSON.parse(content.trim());
        console.log('Successfully parsed response with', response.transactions?.length || 0, 'transactions');
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        console.log('First 500 chars of content:', content.substring(0, 500));
        console.log('Last 500 chars of content:', content.substring(content.length - 500));
        
        // Try to fix truncated JSON by finding the last complete transaction
        try {
          // Find where transactions array starts
          const transStart = content.indexOf('"transactions"');
          if (transStart === -1) {
            throw new Error('No transactions array found');
          }
          
          // Find the opening bracket of transactions array
          const arrayStart = content.indexOf('[', transStart);
          if (arrayStart === -1) {
            throw new Error('No transactions array bracket found');
          }
          
          // Find all complete transaction objects
          const transactions = [];
          let braceCount = 0;
          let inString = false;
          let escape = false;
          let currentTransaction = '';
          
          for (let i = arrayStart + 1; i < content.length; i++) {
            const char = content[i];
            
            if (!escape && char === '"') {
              inString = !inString;
            }
            
            if (!inString && !escape) {
              if (char === '{') braceCount++;
              if (char === '}') {
                braceCount--;
                currentTransaction += char;
                
                if (braceCount === 0 && currentTransaction.trim()) {
                  try {
                    const transaction = JSON.parse(currentTransaction);
                    transactions.push(transaction);
                    currentTransaction = '';
                  } catch (parseErr) {
                    console.log('Failed to parse transaction:', currentTransaction.substring(0, 100));
                    console.error('Parse error:', parseErr);
                  }
                }
                continue;
              }
              if (char === ']' && braceCount === 0) {
                break; // End of array
              }
            }
            
            if (braceCount > 0 || (braceCount === 0 && char === '{')) {
              currentTransaction += char;
            }
            
            escape = !escape && char === '\\';
          }
          
          // Extract bank info from the beginning
          let bankName = null;
          let accountNumber = null;
          const bankMatch = content.match(/"bankName"\s*:\s*"([^"]+)"/); 
          const accountMatch = content.match(/"accountNumber"\s*:\s*"([^"]+)"/); 
          
          if (bankMatch) bankName = bankMatch[1];
          if (accountMatch) accountNumber = accountMatch[1];
          
          response = {
            bankName,
            accountNumber,
            transactions
          };
          
          console.log('Recovered', transactions.length, 'complete transactions from truncated JSON');
        } catch (recoveryError) {
          console.error('Recovery error:', recoveryError);
          throw new Error('Failed to parse AI response: ' + (parseError instanceof Error ? parseError.message : 'Unknown error'));
        }
      }
      
      const transactions: Transaction[] = response.transactions.map((t: {
        date: string;
        description: string;
        amount: number;
        balance?: number;
        type: string;
        category?: string;
      }, index: number) => ({
        id: `${Date.now()}-${index}`,
        date: new Date(t.date),
        description: t.description || '',
        amount: Math.abs(Number(t.amount) || 0),
        balance: t.balance ? Number(t.balance) : undefined,
        type: (t.type || 'debit') as 'debit' | 'credit',
        category: t.category || undefined
      }));

      // If we reach here, the attempt was successful, return the result
      return {
        transactions,
        bankName: response.bankName,
        accountNumber: response.accountNumber,
        dateRange: response.dateRange ? {
          start: new Date(response.dateRange.start),
          end: new Date(response.dateRange.end)
        } : undefined
      };
      } catch (error) {
        console.error('Processing attempt failed:', error);
        console.error(`DeepSeek extraction error (attempt ${attempt + 1}):`, error);
        if (attempt === retries) {
          // Last attempt failed, throw the error
          throw new Error(`Failed to extract transactions using DeepSeek after ${retries + 1} attempts: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }
    }
    
    // This should never be reached, but added for TypeScript completeness
    throw new Error('Unexpected error: retry loop completed without success or failure');
  }
}