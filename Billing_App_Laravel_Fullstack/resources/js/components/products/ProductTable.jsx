import React from 'react';
import DataTable from '../shared/DataTable';

const columns = [
    { label: '#' },
    { label: 'Name' },
    { label: 'Price', align: 'right' },
    { label: 'Action', align: 'right' },
];

function ProductTable({ products, loading, onDelete }) {
    return (
        <DataTable columns={columns} loading={loading} emptyMessage="No products found.">
            {products.length > 0 &&
                products.map((product, idx) => (
                    <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-500">{idx + 1}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 text-right">₹{parseFloat(product.price).toFixed(2)}</td>
                        <td className="px-6 py-4 text-right">
                            <button
                                onClick={() => onDelete(product.id)}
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

export default ProductTable;
