import type { Transaction } from "@/components/TransactionTable";

export async function getTransactions(userId: string): Promise<Transaction[]> {
  return [
    {
      name: "Maria Oliveira",
      email: "maria@example.com",
      amount: 55,
      currency: "USDC",
      date: "2025-07-07",
    },
    {
      name: "Carlos Souza",
      email: "carlos@example.com",
      amount: 110,
      currency: "USDT",
      date: "2025-07-06",
    },
    {
      name: "João Lima",
      email: "joao@example.com",
      amount: 89,
      currency: "USDC",
      date: "2025-07-05",
    },
  ];
}
