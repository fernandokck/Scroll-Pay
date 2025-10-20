export default function WalletCard({ currency, amount }: { currency: string; amount: number }) {
  return (
    <div className="bg-white p-6 shadow-lg rounded-2xl">
      <h2 className="text-xl font-semibold">{currency}</h2>
      <p className="text-3xl font-bold mt-2">{amount.toFixed(2)}</p>
    </div>
  );
}
