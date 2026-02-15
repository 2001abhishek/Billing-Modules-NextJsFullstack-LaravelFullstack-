import React from 'react';

function DataTable({ columns, children, loading, emptyMessage = 'No data found.' }) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
                <thead className="bg-gray-50">
                    <tr>
                        {columns.map((col, idx) => (
                            <th
                                key={idx}
                                className={`px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}
                            >
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {loading ? (
                        <tr><td colSpan={columns.length} className="px-6 py-4 text-center text-gray-500">Loading...</td></tr>
                    ) : (
                        children || (
                            <tr><td colSpan={columns.length} className="px-6 py-4 text-center text-gray-500">{emptyMessage}</td></tr>
                        )
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default DataTable;
