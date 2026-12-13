import Link from "next/link";

export default function Login() {
  return (
    <div className="max-w-md mx-auto mt-10 border rounded-lg p-6">
      <h1 className="text-2xl font-bold mb-4">City Home Login</h1>

      <input
        type="email"
        placeholder="Email"
        className="w-full border p-2 mb-3 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border p-2 mb-4 rounded"
      />

      <button className="bg-blue-700 text-white px-4 py-2 rounded w-full">
        Login
      </button>
      <Link href="/register" className="text-black">
        Register
      </Link>
    </div>
  );
}
