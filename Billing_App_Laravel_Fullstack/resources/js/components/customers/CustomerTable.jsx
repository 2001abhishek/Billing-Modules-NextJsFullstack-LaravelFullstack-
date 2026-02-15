import React from 'react';
import DataTable from '../shared/DataTable';

const columns = [
    { label: '#' },
    { label: 'Name' },
    { label: 'Mobile Number' },
    { label: 'Action', align: 'right' },
];

function CustomerTable({ customers, loading, onDelete }) {
    return (
        <DataTable columns={columns} loading={loading} emptyMessage="No customers found.">
            {customers.length > 0 &&
                customers.map((customer, idx) => (
                    <tr key={customer.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-500">{idx + 1}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{customer.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{customer.mobile_number}</td>
                        <td className="px-6 py-4 text-right">
                            <button
                                onClick={() => onDelete(customer.id)}
                                className="text-red-600 hover:text-red-800 text-sm font-medium"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
        </DataTable>
    );
}

export default CustomerTable;
