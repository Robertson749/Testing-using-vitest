import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TransactionList } from './TransactionList';
import type { Transaction } from '../types';

const transactions: Transaction[] = [
  { id: '1', description: 'Coffee', amount: -5, date: '2024-02-20', category: 'Food' },
  { id: '2', description: 'Salary', amount: 3000, date: '2024-02-15', category: 'Income' },
];

describe('TransactionList', () => {
  it('displays all transactions', () => {
    render(<TransactionList transactions={transactions} />);
    expect(screen.getByTestId('transaction-list')).toBeInTheDocument();
    expect(screen.getByTestId('transaction-item-1')).toBeInTheDocument();
    expect(screen.getByTestId('transaction-item-2')).toBeInTheDocument();
  });

  it('shows description, amount, date, and category for each transaction', () => {
    render(<TransactionList transactions={transactions} />);
    const descriptions = screen.getAllByTestId('transaction-description');
    const amounts = screen.getAllByTestId('transaction-amount');
    expect(descriptions[0]).toHaveTextContent('Coffee');
    expect(descriptions[1]).toHaveTextContent('Salary');
    expect(amounts[0]).toHaveTextContent('-5');
    expect(amounts[1]).toHaveTextContent('3000');
    expect(screen.getByText('2024-02-20')).toBeInTheDocument();
    expect(screen.getByText('Food')).toBeInTheDocument();
  });

  it('displays no-transactions message when list is empty', () => {
    render(<TransactionList transactions={[]} />);
    expect(screen.getByTestId('no-transactions-message')).toBeInTheDocument();
    expect(screen.getByText('No transactions to display.')).toBeInTheDocument();
    expect(screen.queryByTestId('transaction-list')).not.toBeInTheDocument();
  });

  it('has accessible list structure', () => {
    render(<TransactionList transactions={transactions} />);
    const list = screen.getByTestId('transaction-list');
    expect(list).toHaveAttribute('role', 'list');
  });
});
