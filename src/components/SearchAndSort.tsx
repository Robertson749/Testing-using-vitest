import type { SortField, SortOrder } from '../types';

interface SearchAndSortProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSortFieldChange: (field: SortField) => void;
  onSortOrderChange: (order: SortOrder) => void;
}

const SORT_FIELDS: { value: SortField; label: string }[] = [
  { value: 'date', label: 'Date' },
  { value: 'amount', label: 'Amount' },
  { value: 'description', label: 'Description' },
  { value: 'category', label: 'Category' },
];

export function SearchAndSort({
  searchQuery,
  onSearchChange,
  sortField,
  sortOrder,
  onSortFieldChange,
  onSortOrderChange,
}: SearchAndSortProps) {
  return (
    <div data-testid="search-and-sort" role="search">
      <label htmlFor="search-transactions">Search transactions</label>
      <input
        id="search-transactions"
        data-testid="search-input"
        type="search"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by description, category, amount, date..."
        aria-label="Search transactions"
      />
      <label htmlFor="sort-field">Sort by</label>
      <select
        id="sort-field"
        data-testid="sort-field"
        value={sortField}
        onChange={(e) => onSortFieldChange(e.target.value as SortField)}
      >
        {SORT_FIELDS.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <select
        data-testid="sort-order"
        value={sortOrder}
        onChange={(e) => onSortOrderChange(e.target.value as SortOrder)}
        aria-label="Sort order"
      >
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </div>
  );
}
