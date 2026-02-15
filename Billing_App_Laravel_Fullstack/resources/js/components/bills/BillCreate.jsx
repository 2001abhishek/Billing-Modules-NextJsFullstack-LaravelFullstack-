import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

function BillCreate() {
    const navigate = useNavigate();
    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [customerId, setCustomerId] = useState('');
    const [billDate, setBillDate] = useState(new Date().toISOString().split('T')[0]);
    const [discount, setDiscount] = useState(0);
    const [paymentOption, setPaymentOption] = useState('unpaid');
    const [customPayment, setCustomPayment] = useState('');
    const [items, setItems] = useState([{ product_id: '', quantity: 1 }]);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [custRes, prodRes] = await Promise.all([
                    api.get('/customers'),
                    api.get('/products'),
                ]);
                setCustomers(custRes.data);
                setProducts(prodRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    const addItem = () => {
        setItems([...items, { product_id: '', quantity: 1 }]);
    };

    const removeItem = (index) => {
        if (items.length === 1) return;
        setItems(items.filter((_, i) => i !== index));
    };

    const updateItem = (index, field, value) => {
        const updated = [...items];
        updated[index][field] = value;
        setItems(updated);
    };

    const getProductPrice = (productId) => {
        const product = products.find(p => p.id === parseInt(productId));
        return product ? parseFloat(product.price) : 0;
    };

    const getItemTotal = (item) => {
        return getProductPrice(item.product_id) * item.quantity;
    };

    const subtotal = items.reduce((sum, item) => sum + getItemTotal(item), 0);
    const netAmount = subtotal - (parseFloat(discount) || 0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        const validItems = items.filter(item => item.product_id);
        if (validItems.length === 0) {
            setError('Please add at least one item.');
            setSubmitting(false);
            return;
        }

        try {
            const payload = {
                customer_id: parseInt(customerId),
                bill_date: billDate,
                discount: parseFloat(discount) || 0,
                payment_option: paymentOption,
                items: validItems.map(item => ({
                    product_id: parseInt(item.product_id),
                    quantity: parseInt(item.quantity),
                })),
            };

            if (paymentOption === 'custom') {
                payload.payment_amount = parseFloat(customPayment) || 0;
            }

            const res = await api.post('/bills', payload);
            navigate(`/bills/${res.data.id}`);
        } catch (err) {
            if (err.response?.data?.errors) {
                const messages = Object.values(err.response.data.errors).flat();
                setError(messages.join(', '));
            } else if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError('Something went wrong.');
            }
            setSubmitting(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Bill</h2>

            <form onSubmit={handleSubmit}>
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
                        {error}
                    </div>
                )}

                {/* Bill Info */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Bill Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Customer *</label>
                            <select
                                value={customerId}
                                onChange={(e) => setCustomerId(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            >
                                <option value="">Select Customer</option>
                                {customers.map(c => (
                                    <option key={c.id} value={c.id}>{c.name} - {c.mobile_number}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Bill Date *</label>
                            <input
                                type="date"
                                value={billDate}
                                onChange={(e) => setBillDate(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Discount</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={discount}
                                onChange={(e) => setDiscount(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    {/* Payment Option */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Payment Status *</label>
                            <select
                                value={paymentOption}
                                onChange={(e) => {
                                    setPaymentOption(e.target.value);
                                    if (e.target.value !== 'custom') setCustomPayment('');
                                }}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            >
                                <option value="unpaid">Unpaid (Due)</option>
                                <option value="paid">Paid (Full Amount)</option>
                                <option value="custom">Custom Amount</option>
                            </select>
                        </div>
                        {paymentOption === 'custom' && (
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Payment Amount *</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0.01"
                                    max={netAmount > 0 ? netAmount : undefined}
                                    value={customPayment}
                                    onChange={(e) => setCustomPayment(e.target.value)}
                                    required
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                    placeholder="Enter payment amount"
                                />
                            </div>
                        )}
                        {paymentOption !== 'unpaid' && (
                            <div className="flex items-end">
                                <div className="bg-green-50 border border-green-200 rounded-md px-4 py-2 w-full">
                                    <p className="text-sm text-green-700">
                                        Paying: <span className="font-bold">
                                            ₹{paymentOption === 'paid'
                                                ? (netAmount > 0 ? netAmount.toFixed(2) : '0.00')
                                                : (parseFloat(customPayment) || 0).toFixed(2)
                                            }
                                        </span>
                                        {paymentOption === 'custom' && netAmount > 0 && (
                                            <span className="ml-2 text-gray-500">
                                                (Due: ₹{(netAmount - (parseFloat(customPayment) || 0)).toFixed(2)})
                                            </span>
                                        )}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bill Items */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-gray-700">Bill Items</h3>
                        <button
                            type="button"
                            onClick={addItem}
                            className="bg-green-500 text-white px-3 py-1.5 rounded-md hover:bg-green-600 transition-colors text-sm font-medium"
                        >
                            + Add Item
                        </button>
                    </div>

                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="pb-2 text-left text-xs font-semibold text-gray-500 uppercase">#</th>
                                <th className="pb-2 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                                <th className="pb-2 text-right text-xs font-semibold text-gray-500 uppercase w-24">Rate</th>
                                <th className="pb-2 text-right text-xs font-semibold text-gray-500 uppercase w-24">Qty</th>
                                <th className="pb-2 text-right text-xs font-semibold text-gray-500 uppercase w-32">Total</th>
                                <th className="pb-2 text-right text-xs font-semibold text-gray-500 uppercase w-16"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, idx) => (
                                <tr key={idx} className="border-b border-gray-100">
                                    <td className="py-3 text-sm text-gray-500">{idx + 1}</td>
                                    <td className="py-3">
                                        <select
                                            value={item.product_id}
                                            onChange={(e) => updateItem(idx, 'product_id', e.target.value)}
                                            required
                                            className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                        >
                                            <option value="">Select Product</option>
                                            {products.map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="py-3 text-right text-sm text-gray-600">
                                        ₹{getProductPrice(item.product_id).toFixed(2)}
                                    </td>
                                    <td className="py-3">
                                        <input
                                            type="number"
                                            min="1"
                                            value={item.quantity}
                                            onChange={(e) => updateItem(idx, 'quantity', parseInt(e.target.value) || 1)}
                                            className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm text-right focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                        />
                                    </td>
                                    <td className="py-3 text-right text-sm font-medium text-gray-900">
                                        ₹{getItemTotal(item).toFixed(2)}
                                    </td>
                                    <td className="py-3 text-right">
                                        {items.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeItem(idx)}
                                                className="text-red-500 hover:text-red-700 text-sm"
                                            >
                                                ✕
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Summary */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex flex-col items-end space-y-2">
                        <div className="flex justify-between w-64">
                            <span className="text-gray-600">Subtotal:</span>
                            <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between w-64">
                            <span className="text-gray-600">Discount:</span>
                            <span className="text-red-600">- ₹{(parseFloat(discount) || 0).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between w-64 border-t pt-2">
                            <span className="text-lg font-bold text-gray-800">Net Amount:</span>
                            <span className="text-lg font-bold text-indigo-600">₹{netAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="bg-indigo-600 text-white px-8 py-3 rounded-md hover:bg-indigo-700 transition-colors font-medium text-lg disabled:opacity-50"
                    >
                        {submitting ? 'Creating...' : 'Create Bill'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default BillCreate;
