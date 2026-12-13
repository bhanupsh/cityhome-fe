import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-700 text-white px-6 py-4 flex justify-between header-nav">
      <h1 className="text-xl font-bold">City Home</h1>

      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/employees">Employees</Link>
        <Link href="/login">Login</Link>
      </div>
      <div className="flex items-center gap-5">
        <button className="cursor-pointer">
          <span className="text-xl">🛒</span>
        </button>

        <button className="cursor-pointer">
          <span className="text-xl">👤</span>
        </button>
      </div>
    </nav>
  );
}
