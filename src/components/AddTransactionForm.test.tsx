import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AddTransactionForm } from './AddTransactionForm';

describe('AddTransactionForm', () => {
  it('renders form with description, amount, category inputs and submit button', () => {
    render(<AddTransactionForm onAdd={() => {}} />);
    expect(screen.getByTestId('add-transaction-form')).toBeInTheDocument();
    expect(screen.getByTestId('input-description')).toBeInTheDocument();
    expect(screen.getByTestId('input-amount')).toBeInTheDocument();
    expect(screen.getByTestId('input-category')).toBeInTheDocument();
    expect(screen.getByTestId('submit-transaction')).toBeInTheDocument();
  });

  it('calls onAdd with entered values when form is submitted', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddTransactionForm onAdd={onAdd} />);
    await user.type(screen.getByTestId('input-description'), 'Books');
    await user.type(screen.getByTestId('input-amount'), '25.99');
    await user.type(screen.getByTestId('input-category'), 'Shopping');
    await user.click(screen.getByTestId('submit-transaction'));
    expect(onAdd).toHaveBeenCalledWith('Books', 25.99, 'Shopping');
  });

  it('clears inputs after successful submit', async () => {
    const user = userEvent.setup();
    render(<AddTransactionForm onAdd={() => {}} />);
    const desc = screen.getByTestId('input-description');
    const amount = screen.getByTestId('input-amount');
    await user.type(desc, 'Lunch');
    await user.type(amount, '12');
    await user.click(screen.getByTestId('submit-transaction'));
    expect(desc).toHaveValue('');
    expect(amount).toHaveValue('');
  });

  it('uses Other as category when category is empty', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddTransactionForm onAdd={onAdd} />);
    await user.type(screen.getByTestId('input-description'), 'Misc');
    await user.type(screen.getByTestId('input-amount'), '10');
    await user.click(screen.getByTestId('submit-transaction'));
    expect(onAdd).toHaveBeenCalledWith('Misc', 10, 'Other');
  });
});
