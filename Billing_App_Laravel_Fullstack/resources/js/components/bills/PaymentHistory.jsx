import React from 'react';

function PaymentHistory({ payments }) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-700">Payment History</h3>
            </div>
            {!payments?.length ? (
                <div className="px-6 py-4 text-gray-500 text-sm">No payments recorded yet.</div>
            ) : (
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">#</th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                            <th className="px-4 py-2 text-right text-xs font-semibold text-gray-500 uppercase">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {payments.map((payment, idx) => (
                            <tr key={payment.id}>
                                <td className="px-4 py-3 text-sm text-gray-500">{idx + 1}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{payment.payment_date}</td>
                                <td className="px-4 py-3 text-sm font-medium text-green-600 text-right">₹{parseFloat(payment.amount).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default PaymentHistory;
