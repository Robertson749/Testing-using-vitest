import { describe, it, expect } from 'vitest';
import {
  filterTransactions,
  sortTransactions,
  createId,
} from './transactions';
import type { Transaction } from '../types';

const sample: Transaction[] = [
  { id: '1', description: 'Groceries', amount: -85.5, date: '2024-02-20', category: 'Food' },
  { id: '2', description: 'Salary', amount: 3500, date: '2024-02-15', category: 'Income' },
  { id: '3', description: 'Electric bill', amount: -120, date: '2024-02-18', category: 'Utilities' },
];

describe('filterTransactions', () => {
  it('returns all transactions when search query is empty', () => {
    expect(filterTransactions(sample, '')).toEqual(sample);
    expect(filterTransactions(sample, '   ')).toEqual(sample);
  });

  it('filters by description (case insensitive)', () => {
    expect(filterTransactions(sample, 'groc')).toHaveLength(1);
    expect(filterTransactions(sample, 'groc')[0].description).toBe('Groceries');
    expect(filterTransactions(sample, 'SALARY')).toHaveLength(1);
  });

  it('filters by category', () => {
    expect(filterTransactions(sample, 'utilities')).toHaveLength(1);
    expect(filterTransactions(sample, 'Food')).toHaveLength(1);
  });

  it('filters by amount', () => {
    expect(filterTransactions(sample, '3500')).toHaveLength(1);
    expect(filterTransactions(sample, '85')).toHaveLength(1);
  });

  it('filters by date', () => {
    expect(filterTransactions(sample, '2024-02-18')).toHaveLength(1);
  });

  it('returns empty array when no match', () => {
    expect(filterTransactions(sample, 'xyz')).toHaveLength(0);
  });
});

describe('sortTransactions', () => {
  it('sorts by amount ascending', () => {
    const sorted = sortTransactions(sample, 'amount', 'asc');
    expect(sorted.map((t) => t.amount)).toEqual([-120, -85.5, 3500]);
  });

  it('sorts by amount descending', () => {
    const sorted = sortTransactions(sample, 'amount', 'desc');
    expect(sorted.map((t) => t.amount)).toEqual([3500, -85.5, -120]);
  });

  it('sorts by date ascending', () => {
    const sorted = sortTransactions(sample, 'date', 'asc');
    expect(sorted[0].date).toBe('2024-02-15');
    expect(sorted[2].date).toBe('2024-02-20');
  });

  it('sorts by description ascending', () => {
    const sorted = sortTransactions(sample, 'description', 'asc');
    expect(sorted[0].description).toBe('Electric bill');
    expect(sorted[2].description).toBe('Salary');
  });

  it('sorts by category ascending', () => {
    const sorted = sortTransactions(sample, 'category', 'asc');
    expect(sorted.map((t) => t.category)).toEqual(['Food', 'Income', 'Utilities']);
  });

  it('does not mutate original array', () => {
    const copy = [...sample];
    sortTransactions(sample, 'amount', 'asc');
    expect(sample).toEqual(copy);
  });
});

describe('createId', () => {
  it('returns a non-empty string', () => {
    expect(createId()).toBeTruthy();
    expect(typeof createId()).toBe('string');
  });

  it('returns unique ids', () => {
    const ids = new Set([createId(), createId(), createId()]);
    expect(ids.size).toBe(3);
  });
});
