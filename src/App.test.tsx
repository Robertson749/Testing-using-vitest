import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Banking App - Display transactions', () => {
  it('renders the banking app and main heading', () => {
    render(<App />);
    expect(screen.getByTestId('banking-app')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /banking expenditure tracker/i })).toBeInTheDocument();
  });

  it('displays initial list of transactions', () => {
    render(<App />);
    expect(screen.getByTestId('transaction-list')).toBeInTheDocument();
    expect(screen.getByText('Groceries')).toBeInTheDocument();
    expect(screen.getByText('Salary')).toBeInTheDocument();
    expect(screen.getByText('Electric bill')).toBeInTheDocument();
  });

  it('displays transaction amounts and categories', () => {
    render(<App />);
    expect(screen.getByText('-85.5')).toBeInTheDocument();
    expect(screen.getByText('3500')).toBeInTheDocument();
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('Utilities')).toBeInTheDocument();
  });
});

describe('Banking App - Add transaction', () => {
  it('adds a new transaction and displays it in the list', async () => {
    const user = userEvent.setup();
    render(<App />);
    const initialCount = screen.getAllByTestId(/transaction-item-/).length;
    await user.type(screen.getByTestId('input-description'), 'New Expense');
    await user.type(screen.getByTestId('input-amount'), '50');
    await user.click(screen.getByTestId('submit-transaction'));
    const afterCount = screen.getAllByTestId(/transaction-item-/).length;
    expect(afterCount).toBe(initialCount + 1);
    expect(screen.getByText('New Expense')).toBeInTheDocument();
    expect(screen.getByText('50')).toBeInTheDocument();
  });
});

describe('Banking App - Search transactions', () => {
  it('filters transactions when user types in search', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByTestId('search-input'), 'groceries');
    expect(screen.getByText('Groceries')).toBeInTheDocument();
    expect(screen.queryByText('Salary')).not.toBeInTheDocument();
  });

  it('filters by category', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByTestId('search-input'), 'Utilities');
    expect(screen.getByText('Electric bill')).toBeInTheDocument();
    expect(screen.getByText('Internet')).toBeInTheDocument();
  });

  it('shows no transactions message when search has no match', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByTestId('search-input'), 'nonexistent123');
    expect(screen.getByTestId('no-transactions-message')).toBeInTheDocument();
  });
});

describe('Banking App - Sort transactions', () => {
  it('sorts by amount when sort field is amount', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByTestId('sort-field'), 'amount');
    await user.selectOptions(screen.getByTestId('sort-order'), 'asc');
    const list = screen.getByTestId('transaction-list');
    const amounts = list.querySelectorAll('[data-testid="transaction-amount"]');
    const values = Array.from(amounts).map((el) => parseFloat(el.textContent ?? ''));
    const sortedAsc = [...values].sort((a, b) => a - b);
    expect(values).toEqual(sortedAsc);
  });

  it('sorts by description when sort field is description', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByTestId('sort-field'), 'description');
    await user.selectOptions(screen.getByTestId('sort-order'), 'asc');
    const list = screen.getByTestId('transaction-list');
    const descriptions = list.querySelectorAll('[data-testid="transaction-description"]');
    const texts = Array.from(descriptions).map((el) => el.textContent ?? '');
    const sorted = [...texts].sort((a, b) => a.localeCompare(b));
    expect(texts).toEqual(sorted);
  });

  it('toggles sort order when sort order is changed', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByTestId('sort-field'), 'amount');
    await user.selectOptions(screen.getByTestId('sort-order'), 'desc');
    const list = screen.getByTestId('transaction-list');
    const amounts = list.querySelectorAll('[data-testid="transaction-amount"]');
    const values = Array.from(amounts).map((el) => parseFloat(el.textContent ?? ''));
    const sortedDesc = [...values].sort((a, b) => b - a);
    expect(values).toEqual(sortedDesc);
  });
});
