import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchAndSort } from './SearchAndSort';

const defaultProps = {
  searchQuery: '',
  onSearchChange: () => {},
  sortField: 'date' as const,
  sortOrder: 'desc' as const,
  onSortFieldChange: () => {},
  onSortOrderChange: () => {},
};

describe('SearchAndSort', () => {
  it('renders search input and sort controls', () => {
    render(<SearchAndSort {...defaultProps} />);
    expect(screen.getByTestId('search-and-sort')).toBeInTheDocument();
    expect(screen.getByTestId('search-input')).toBeInTheDocument();
    expect(screen.getByTestId('sort-field')).toBeInTheDocument();
    expect(screen.getByTestId('sort-order')).toBeInTheDocument();
  });

  it('displays current search query', () => {
    render(<SearchAndSort {...defaultProps} searchQuery="coffee" />);
    expect(screen.getByTestId('search-input')).toHaveValue('coffee');
  });

  it('calls onSearchChange when user types in search', async () => {
    const user = userEvent.setup();
    const onSearchChange = vi.fn();
    render(<SearchAndSort {...defaultProps} onSearchChange={onSearchChange} />);
    await user.type(screen.getByTestId('search-input'), 'bill');
    expect(onSearchChange).toHaveBeenCalled();
  });

  it('calls onSortFieldChange when sort field is changed', async () => {
    const user = userEvent.setup();
    const onSortFieldChange = vi.fn();
    render(<SearchAndSort {...defaultProps} onSortFieldChange={onSortFieldChange} />);
    await user.selectOptions(screen.getByTestId('sort-field'), 'amount');
    expect(onSortFieldChange).toHaveBeenCalledWith('amount');
  });

  it('calls onSortOrderChange when sort order is changed', async () => {
    const user = userEvent.setup();
    const onSortOrderChange = vi.fn();
    render(<SearchAndSort {...defaultProps} onSortOrderChange={onSortOrderChange} />);
    await user.selectOptions(screen.getByTestId('sort-order'), 'asc');
    expect(onSortOrderChange).toHaveBeenCalledWith('asc');
  });

  it('has sort options for date, amount, description, category', () => {
    render(<SearchAndSort {...defaultProps} />);
    const select = screen.getByTestId('sort-field');
    expect(select).toContainElement(screen.getByRole('option', { name: 'Date' }));
    expect(select).toContainElement(screen.getByRole('option', { name: 'Amount' }));
    expect(select).toContainElement(screen.getByRole('option', { name: 'Description' }));
    expect(select).toContainElement(screen.getByRole('option', { name: 'Category' }));
  });
});
