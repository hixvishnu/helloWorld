import { NextRequest, NextResponse } from 'next/server';
import { ExportUtils } from '@/lib/export-utils';
import { Transaction, ExportOptions } from '@/types';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ format: string }> }
) {
  try {
    const { transactions, options } = await request.json();
    const { format } = await params;

    if (!transactions || !Array.isArray(transactions)) {
      return NextResponse.json(
        { error: 'Invalid transactions data' },
        { status: 400 }
      );
    }

    if (format !== 'csv' && format !== 'xlsx') {
      return NextResponse.json(
        { error: 'Invalid format. Use csv or xlsx' },
        { status: 400 }
      );
    }

    // Convert date strings back to Date objects
    const processedTransactions: Transaction[] = transactions.map(t => ({
      ...t,
      date: new Date(t.date)
    }));

    const exportOptions: ExportOptions = {
      format: format as 'csv' | 'xlsx',
      dateRange: options?.dateRange ? {
        start: new Date(options.dateRange.start),
        end: new Date(options.dateRange.end)
      } : undefined,
      includeBalance: options?.includeBalance ?? true,
      includeCategory: options?.includeCategory ?? true
    };

    if (format === 'csv') {
      const csv = ExportUtils.generateCSV(processedTransactions, exportOptions);
      
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename="transactions.csv"'
        }
      });
    } else {
      const excel = ExportUtils.generateExcel(processedTransactions, exportOptions);
      
      return new NextResponse(new Uint8Array(excel), {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': 'attachment; filename="transactions.xlsx"'
        }
      });
    }
  } catch (error) {
    console.error('Download error:', error);
    return NextResponse.json(
      { error: 'Failed to generate file' },
      { status: 500 }
    );
  }
}