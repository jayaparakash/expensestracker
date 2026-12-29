import { toInputDate } from './format';

// Wrap a value in quotes and escape inner quotes so commas/newlines don't break the CSV
const escapeCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

export const exportTransactionsToCsv = (transactions, filename = 'transactions.csv') => {
  const headers = ['Date', 'Title', 'Type', 'Category', 'Amount', 'Note'];

  const rows = transactions.map((t) =>
    [toInputDate(t.date), t.title, t.type, t.category, t.amount, t.note].map(escapeCell).join(',')
  );

  // ﻿ (BOM) makes Excel open the file as UTF-8 correctly
  const csv = '﻿' + [headers.join(','), ...rows].join('\n');

  // Create a temporary download link and click it
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
