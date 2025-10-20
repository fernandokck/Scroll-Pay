export type Transaction = {
  name: string;
  email: string;
  amount: number;
  currency: string;
  date: string;
};

export default function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  return (
    <table className="w-full border-collapse bg-white rounded-2xl shadow-lg overflow-hidden">
      <thead className="bg-indigo-100">
        <tr>
          <th className="p-3 text-left">Nome</th>
          <th className="p-3 text-left">E-mail</th>
          <th className="p-3 text-left">Valor</th>
          <th className="p-3 text-left">Moeda</th>
          <th className="p-3 text-left">Data</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((tx, i) => (
          <tr key={i} className="border-t hover:bg-gray-50">
            <td className="p-3">{tx.name}</td>
            <td className="p-3">{tx.email}</td>
            <td className="p-3">{tx.amount}</td>
            <td className="p-3">{tx.currency}</td>
            <td className="p-3">{tx.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
