export interface User {
  id: string;
  name: string;
  email: string;
  feeStatus: 'paid' | 'unpaid';
}
