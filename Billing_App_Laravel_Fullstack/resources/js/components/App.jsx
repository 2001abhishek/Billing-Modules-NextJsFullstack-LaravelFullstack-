import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import CustomerList from './customers/CustomerList';
import ProductList from './products/ProductList';
import BillCreate from './bills/BillCreate';
import BillList from './bills/BillList';
import BillDetail from './bills/BillDetail';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                {/* Navbar */}
                <nav className="bg-white shadow-md border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <h1 className="text-xl font-bold text-indigo-600">Billing App</h1>
                            </div>
                            <div className="flex items-center space-x-1">
                                <NavLink
                                    to="/"
                                    end
                                    className={({ isActive }) =>
                                        `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                            isActive
                                                ? 'bg-indigo-100 text-indigo-700'
                                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                        }`
                                    }
                                >
                                    Customers
                                </NavLink>
                                <NavLink
                                    to="/products"
                                    className={({ isActive }) =>
                                        `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                            isActive
                                                ? 'bg-indigo-100 text-indigo-700'
                                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                        }`
                                    }
                                >
                                    Products
                                </NavLink>
                                <NavLink
                                    to="/bills"
                                    className={({ isActive }) =>
                                        `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                            isActive
                                                ? 'bg-indigo-100 text-indigo-700'
                                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                        }`
                                    }
                                >
                                    Bills
                                </NavLink>
                                <NavLink
                                    to="/bills/create"
                                    className={({ isActive }) =>
                                        `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                            isActive
                                                ? 'bg-indigo-600 text-white'
                                                : 'bg-indigo-500 text-white hover:bg-indigo-600'
                                        }`
                                    }
                                >
                                    + New Bill
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Routes>
                        <Route path="/" element={<CustomerList />} />
                        <Route path="/products" element={<ProductList />} />
                        <Route path="/bills" element={<BillList />} />
                        <Route path="/bills/create" element={<BillCreate />} />
                        <Route path="/bills/:id" element={<BillDetail />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
