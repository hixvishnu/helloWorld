import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { Transaction, ExportOptions } from '@/types';

export class ExportUtils {
  private static formatTransaction(
    transaction: Transaction, 
    options: ExportOptions
  ): Record<string, string | number> {
    // Ensure date is a Date object
    const transactionDate = transaction.date instanceof Date 
      ? transaction.date 
      : new Date(transaction.date);
    
    const formatted: Record<string, string | number> = {
      Date: transactionDate.toLocaleDateString(),
      Description: transaction.description,
      Type: transaction.type.toUpperCase(),
      Amount: transaction.type === 'debit' ? -transaction.amount : transaction.amount,
    };

    if (options.includeBalance && transaction.balance !== undefined) {
      formatted.Balance = transaction.balance;
    }

    if (options.includeCategory && transaction.category) {
      formatted.Category = transaction.category;
    }

    return formatted;
  }

  private static filterTransactionsByDateRange(
    transactions: Transaction[],
    dateRange?: { start: Date; end: Date }
  ): Transaction[] {
    if (!dateRange) return transactions;

    return transactions.filter(t => {
      const transactionDate = t.date instanceof Date ? t.date : new Date(t.date);
      return transactionDate >= dateRange.start && transactionDate <= dateRange.end;
    });
  }

  public static generateCSV(
    transactions: Transaction[], 
    options: ExportOptions
  ): string {
    const filteredTransactions = this.filterTransactionsByDateRange(
      transactions,
      options.dateRange
    );

    const data = filteredTransactions.map(t => this.formatTransaction(t, options));

    return Papa.unparse(data, {
      header: true,
      delimiter: ',',
      newline: '\r\n'
    });
  }

  public static generateExcel(
    transactions: Transaction[], 
    options: ExportOptions
  ): Buffer {
    const filteredTransactions = this.filterTransactionsByDateRange(
      transactions,
      options.dateRange
    );

    const data = filteredTransactions.map(t => this.formatTransaction(t, options));

    // Create a new workbook
    const wb = XLSX.utils.book_new();

    // Convert data to worksheet
    const ws = XLSX.utils.json_to_sheet(data);

    // Auto-size columns
    const maxLengths: Record<string, number> = {};
    data.forEach(row => {
      Object.keys(row).forEach(key => {
        const value = String(row[key]);
        maxLengths[key] = Math.max(maxLengths[key] || 10, value.length);
      });
    });

    const wscols = Object.keys(maxLengths).map(key => ({
      wch: Math.min(maxLengths[key] + 2, 50) // Add padding, max 50
    }));
    ws['!cols'] = wscols;

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Transactions');

    // Generate buffer
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' });
    return Buffer.from(excelBuffer);
  }

  public static downloadFile(
    content: string | Buffer,
    filename: string,
    type: 'csv' | 'xlsx'
  ): void {
    const blob = type === 'csv' 
      ? new Blob([content as string], { type: 'text/csv;charset=utf-8;' })
      : new Blob([new Uint8Array(content as Buffer)], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
        });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  }
}