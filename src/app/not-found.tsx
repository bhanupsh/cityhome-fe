import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center p-10">
      <h1 className="text-5xl font-bold">404</h1>

      <p className="mt-4">Sorry, page not found!</p>

      <Link href="/" className="text-blue-600">
        Go to Home
      </Link>
      <br />
      <Link href="/auth/login" className="text-blue-600">
        Login
      </Link>
    </div>
  );
}
