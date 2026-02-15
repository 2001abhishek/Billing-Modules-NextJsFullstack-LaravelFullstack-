import React, { useState } from 'react';
import api from '../../api';
import Card from '../shared/Card';
import ErrorAlert from '../shared/ErrorAlert';
import SuccessAlert from '../shared/SuccessAlert';

function PaymentForm({ billId, dueAmount, onPaymentAdded }) {
    const [amount, setAmount] = useState('');
    const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            await api.post(`/bills/${billId}/payments`, {
                amount: parseFloat(amount),
                payment_date: paymentDate,
            });
            setSuccess(`Payment of ₹${parseFloat(amount).toFixed(2)} recorded successfully!`);
            setAmount('');
            onPaymentAdded();
        } catch (err) {
            if (err.response?.data?.errors) {
                setError(Object.values(err.response.data.errors).flat().join(', '));
            } else if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError('Something went wrong.');
            }
        }
    };

    return (
        <Card title="Add Payment">
            <ErrorAlert message={error} />
            <SuccessAlert message={success} />

            <div className="bg-blue-50 border border-blue-200 rounded-md px-4 py-3 mb-4">
                <p className="text-sm text-blue-700">
                    Due Amount: <span className="font-bold">₹{parseFloat(dueAmount).toFixed(2)}</span>
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Amount *</label>
                    <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        max={dueAmount}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        placeholder="Enter amount"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Payment Date *</label>
                    <input
                        type="date"
                        value={paymentDate}
                        onChange={(e) => setPaymentDate(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors font-medium"
                >
                    Record Payment
                </button>
            </form>
        </Card>
    );
}

export default PaymentForm;
