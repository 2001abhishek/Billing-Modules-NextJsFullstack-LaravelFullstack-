import React from 'react';

function StatusBadge({ status }) {
    const styles = {
        'Paid': 'bg-green-100 text-green-800',
        'Partial Paid': 'bg-yellow-100 text-yellow-800',
        'Unpaid': 'bg-red-100 text-red-800',
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
            {status}
        </span>
    );
}

export default StatusBadge;
