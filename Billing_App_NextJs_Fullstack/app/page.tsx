import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer Management Card */}
        <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-xl font-semibold mb-3">Customer Management</h2>
          <p className="text-gray-600 mb-4">View existing customers and register new ones.</p>
          <Link 
            href="/pages/customers"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Go to Customers
          </Link>
        </div>

        {/* Product Management Card */}
        <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-xl font-semibold mb-3">Product Management</h2>
          <p className="text-gray-600 mb-4">Manage product inventory and pricing.</p>
          <Link 
            href="/pages/products"
            className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
          >
            Go to Products
          </Link>
        </div>

        {/* Billing Card */}
        <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-xl font-semibold mb-3">Billing System</h2>
          <p className="text-gray-600 mb-4">Create bills, manage invoices and payments.</p>
          <div className="flex gap-2">
            <Link 
              href="/pages/billing"
              className="inline-block bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors"
            >
              New Bill
            </Link>
            <Link 
              href="/pages/bills"
              className="inline-block bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
            >
              History
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
