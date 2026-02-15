import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link href="/">Next Billing</Link>
        </div>
        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="hover:text-gray-300">Home</Link>
          </li>
          <li>
            <Link href="/pages/customers" className="hover:text-gray-300">Customers</Link>
          </li>
          <li>
            <Link href="/pages/products" className="hover:text-gray-300">Products</Link>
          </li>
          <li>
            <Link href="/pages/billing" className="hover:text-gray-300">Create Bill</Link>
          </li>
          <li>
            <Link href="/pages/bills" className="hover:text-gray-300">Bill History</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
