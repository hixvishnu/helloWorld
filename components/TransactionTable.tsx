"use client";

import React, { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowUpDown, ArrowUp, ArrowDown, Search } from 'lucide-react';
import { Transaction } from '@/types';

interface TransactionTableProps {
  transactions: Transaction[];
  onDateRangeChange?: (start: Date | null, end: Date | null) => void;
}

type SortField = 'date' | 'description' | 'amount';
type SortOrder = 'asc' | 'desc';

export function TransactionTable({ transactions, onDateRangeChange }: TransactionTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'debit' | 'credit'>('all');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const filteredAndSortedTransactions = useMemo(() => {
    let filtered = [...transactions];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(t => 
        t.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(t => t.type === typeFilter);
    }

    // Apply date range filter
    if (startDate || endDate) {
      filtered = filtered.filter(t => {
        const transDate = t.date instanceof Date ? t.date : new Date(t.date);
        if (startDate && transDate < new Date(startDate)) return false;
        if (endDate && transDate > new Date(endDate)) return false;
        return true;
      });
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'date':
          const dateA = a.date instanceof Date ? a.date : new Date(a.date);
          const dateB = b.date instanceof Date ? b.date : new Date(b.date);
          comparison = dateA.getTime() - dateB.getTime();
          break;
        case 'description':
          comparison = a.description.localeCompare(b.description);
          break;
        case 'amount':
          comparison = a.amount - b.amount;
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [transactions, searchTerm, typeFilter, sortField, sortOrder, startDate, endDate]);

  const totalDebits = useMemo(() => 
    filteredAndSortedTransactions
      .filter(t => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0),
    [filteredAndSortedTransactions]
  );

  const totalCredits = useMemo(() => 
    filteredAndSortedTransactions
      .filter(t => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0),
    [filteredAndSortedTransactions]
  );

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4" />;
    return sortOrder === 'asc' 
      ? <ArrowUp className="h-4 w-4" />
      : <ArrowDown className="h-4 w-4" />;
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as 'all' | 'debit' | 'credit')}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Transaction type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="debit">Debit Only</SelectItem>
            <SelectItem value="credit">Credit Only</SelectItem>
          </SelectContent>
        </Select>

        <Input
          type="date"
          value={startDate}
          onChange={(e) => {
            setStartDate(e.target.value);
            onDateRangeChange?.(
              e.target.value ? new Date(e.target.value) : null,
              endDate ? new Date(endDate) : null
            );
          }}
          placeholder="Start date"
          className="w-[180px]"
        />

        <Input
          type="date"
          value={endDate}
          onChange={(e) => {
            setEndDate(e.target.value);
            onDateRangeChange?.(
              startDate ? new Date(startDate) : null,
              e.target.value ? new Date(e.target.value) : null
            );
          }}
          placeholder="End date"
          className="w-[180px]"
        />
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Total Transactions</p>
          <p className="text-2xl font-semibold">{filteredAndSortedTransactions.length}</p>
        </div>
        <div className="bg-red-50 dark:bg-red-950/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Total Debits</p>
          <p className="text-2xl font-semibold text-red-600 dark:text-red-400">
            ${totalDebits.toFixed(2)}
          </p>
        </div>
        <div className="bg-green-50 dark:bg-green-950/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Total Credits</p>
          <p className="text-2xl font-semibold text-green-600 dark:text-green-400">
            ${totalCredits.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('date')}
                  className="h-8 flex items-center gap-1"
                >
                  Date
                  <SortIcon field="date" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('description')}
                  className="h-8 flex items-center gap-1"
                >
                  Description
                  <SortIcon field="description" />
                </Button>
              </TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('amount')}
                  className="h-8 flex items-center gap-1 ml-auto"
                >
                  Amount
                  <SortIcon field="amount" />
                </Button>
              </TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead>Category</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No transactions found
                </TableCell>
              </TableRow>
            ) : (
              filteredAndSortedTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">
                    {transaction.date instanceof Date 
                      ? transaction.date.toLocaleDateString() 
                      : new Date(transaction.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{transaction.description}</TableCell>
                  <TableCell>
                    <Badge variant={transaction.type === 'debit' ? 'destructive' : 'default'}>
                      {transaction.type}
                    </Badge>
                  </TableCell>
                  <TableCell className={`text-right font-medium ${
                    transaction.type === 'debit' ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {transaction.type === 'debit' ? '-' : '+'}${transaction.amount.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    {transaction.balance !== undefined && transaction.balance !== null 
                      ? `$${transaction.balance.toFixed(2)}` 
                      : '-'}
                  </TableCell>
                  <TableCell>
                    {transaction.category && (
                      <Badge variant="outline" className="text-xs">
                        {transaction.category}
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}