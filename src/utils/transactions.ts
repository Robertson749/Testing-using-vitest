import type { Transaction, SortField, SortOrder } from '../types';

export function filterTransactions(
  transactions: Transaction[],
  searchQuery: string
): Transaction[] {
  if (!searchQuery.trim()) return transactions;
  const q = searchQuery.toLowerCase().trim();
  return transactions.filter(
    (t) =>
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.amount.toString().includes(q) ||
      t.date.includes(q)
  );
}

export function sortTransactions(
  transactions: Transaction[],
  field: SortField,
  order: SortOrder
): Transaction[] {
  const sorted = [...transactions].sort((a, b) => {
    const aVal = a[field];
    const bVal = b[field];
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return order === 'asc' ? aVal - bVal : bVal - aVal;
    }
    const aStr = String(aVal);
    const bStr = String(bVal);
    const cmp = aStr.localeCompare(bStr, undefined, { sensitivity: 'base' });
    return order === 'asc' ? cmp : -cmp;
  });
  return sorted;
}

export function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
