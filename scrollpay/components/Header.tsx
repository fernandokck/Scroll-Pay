export default function Header() {
  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="ScrollPay" className="h-7 w-7" />
          <span className="font-semibold">ScrollPay</span>
        </div>
        <nav className="text-sm text-gray-600">Dashboard</nav>
      </div>
    </header>
  );
}
