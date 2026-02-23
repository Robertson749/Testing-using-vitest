export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
}

export type SortField = 'date' | 'amount' | 'description' | 'category';
export type SortOrder = 'asc' | 'desc';
