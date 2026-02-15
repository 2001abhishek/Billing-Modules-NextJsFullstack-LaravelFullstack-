import React from 'react';

function BillItemsTable({ items }) {
    return (
        <table className="w-full">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">#</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Rate</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Qty</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Total</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
                {items?.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-3 text-sm text-gray-500">{idx + 1}</td>
                        <td className="px-6 py-3 text-sm font-medium text-gray-900">{item.product?.name}</td>
                        <td className="px-6 py-3 text-sm text-gray-600 text-right">₹{parseFloat(item.rate).toFixed(2)}</td>
                        <td className="px-6 py-3 text-sm text-gray-600 text-right">{item.quantity}</td>
                        <td className="px-6 py-3 text-sm font-medium text-gray-900 text-right">₹{parseFloat(item.item_total).toFixed(2)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default BillItemsTable;
