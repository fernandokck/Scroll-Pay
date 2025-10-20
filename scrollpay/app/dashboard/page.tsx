"use client";
import { useEffect, useState } from "react";
import { getBalance } from "@/lib/wallet";
import { getTransactions } from "@/lib/transactions";
import WalletCard from "@/components/WalletCard";
import TransactionTable from "@/components/TransactionTable";

export default function Dashboard() {
  const [balance, setBalance] = useState<{ usdc: number; usdt: number }>({ usdc: 0, usdt: 0 });
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      setBalance(await getBalance());
      setTransactions(await getTransactions("user123"));
    }
    load();
  }, []);

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-6">Dashboard - ScrollPay</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <WalletCard currency="USDC" amount={balance.usdc} />
        <WalletCard currency="USDT" amount={balance.usdt} />
      </div>
      <TransactionTable transactions={transactions} />
      <div className="mt-6">
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          Gerar API Key
        </button>
      </div>
    </main>
  );
}
