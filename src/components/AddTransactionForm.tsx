import { useState, FormEvent } from 'react';

interface AddTransactionFormProps {
  onAdd: (description: string, amount: number, category: string) => void;
}

export function AddTransactionForm({ onAdd }: AddTransactionFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedDesc = description.trim();
    const numAmount = parseFloat(amount);
    if (!trimmedDesc || isNaN(numAmount)) return;
    onAdd(trimmedDesc, numAmount, category.trim() || 'Other');
    setDescription('');
    setAmount('');
    setCategory('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Add transaction"
      data-testid="add-transaction-form"
    >
      <label htmlFor="tx-description">Description</label>
      <input
        id="tx-description"
        data-testid="input-description"
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <label htmlFor="tx-amount">Amount</label>
      <input
        id="tx-amount"
        data-testid="input-amount"
        type="number"
        step="any"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <label htmlFor="tx-category">Category</label>
      <input
        id="tx-category"
        data-testid="input-category"
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Other"
      />
      <button type="submit" data-testid="submit-transaction">
        Add Transaction
      </button>
    </form>
  );
}
