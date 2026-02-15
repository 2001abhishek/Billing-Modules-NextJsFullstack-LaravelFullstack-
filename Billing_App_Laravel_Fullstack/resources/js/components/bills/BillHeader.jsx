import React from 'react';
import StatusBadge from '../shared/StatusBadge';

function BillHeader({ bill }) {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Bill Number</p>
                    <p className="text-lg font-bold text-indigo-600">{bill.bill_number}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Customer</p>
                    <p className="text-lg font-medium text-gray-900">{bill.customer?.name}</p>
                    <p className="text-sm text-gray-500">{bill.customer?.mobile_number}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Bill Date</p>
                    <p className="text-lg text-gray-900">{bill.bill_date}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Status</p>
                    <div className="mt-1"><StatusBadge status={bill.payment_status} /></div>
                </div>
            </div>
        </div>
    );
}

export default BillHeader;
