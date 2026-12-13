import Link from "next/link";

export default function EmployeesLayout({
  children,
}: LayoutProps<"/employees">) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Employee Management</h2>

      <nav className="flex gap-6 border-b pb-3 mb-6">
        <Link href="/employees">Employee List</Link>

        <Link href="/employees/details">Details</Link>

        <Link href="/employees/profile">Profile</Link>
      </nav>

      <main>{children}</main>
    </div>
  );
}
