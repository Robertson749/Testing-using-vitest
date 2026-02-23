import type { Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <p data-testid="no-transactions-message" role="status">
        No transactions to display.
      </p>
    );
  }

  return (
    <section aria-label="Transactions list">
      <ul data-testid="transaction-list" role="list">
        {transactions.map((t) => (
          <li
            key={t.id}
            data-testid={`transaction-item-${t.id}`}
            data-transaction-id={t.id}
          >
            <span data-testid="transaction-description">{t.description}</span>
            <span data-testid="transaction-amount">{t.amount}</span>
            <span data-testid="transaction-date">{t.date}</span>
            <span data-testid="transaction-category">{t.category}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
