import { useState, useMemo } from 'react';
import type { Transaction, SortField, SortOrder } from './types';
import { filterTransactions, sortTransactions } from './utils/transactions';
import { TransactionList } from './components/TransactionList';
import { AddTransactionForm } from './components/AddTransactionForm';
import { SearchAndSort } from './components/SearchAndSort';

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', description: 'Groceries', amount: -85.5, date: '2024-02-20', category: 'Food' },
  { id: '2', description: 'Salary', amount: 3500, date: '2024-02-15', category: 'Income' },
  { id: '3', description: 'Electric bill', amount: -120, date: '2024-02-18', category: 'Utilities' },
  { id: '4', description: 'Coffee shop', amount: -5.25, date: '2024-02-19', category: 'Food' },
  { id: '5', description: 'Internet', amount: -60, date: '2024-02-10', category: 'Utilities' },
];

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const filtered = useMemo(
    () => filterTransactions(transactions, searchQuery),
    [transactions, searchQuery]
  );
  const sorted = useMemo(
    () => sortTransactions(filtered, sortField, sortOrder),
    [filtered, sortField, sortOrder]
  );

  const addTransaction = (description: string, amount: number, category: string) => {
    const newTx: Transaction = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      description,
      amount,
      date: new Date().toISOString().slice(0, 10),
      category: category || 'Other',
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  return (
    <div className="app" data-testid="banking-app">
      <header>
        <h1>Banking Expenditure Tracker</h1>
      </header>
      <AddTransactionForm onAdd={addTransaction} />
      <SearchAndSort
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortField={sortField}
        sortOrder={sortOrder}
        onSortFieldChange={setSortField}
        onSortOrderChange={setSortOrder}
      />
      <TransactionList transactions={sorted} />
      <footer style={{ marginTop: '2rem', fontSize: '0.875rem', opacity: 0.8 }}>
        To view test results in the browser, run: <code>npm run test:ui</code>
      </footer>
    </div>
  );
}

export default App;
