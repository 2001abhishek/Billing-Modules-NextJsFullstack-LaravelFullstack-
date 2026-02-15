import React from 'react';

function BillSummary({ bill }) {
    return (
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div className="flex flex-col items-end space-y-1">
                <div className="flex justify-between w-56">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">₹{parseFloat(bill.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between w-56">
                    <span className="text-gray-600">Discount:</span>
                    <span className="text-red-600">- ₹{parseFloat(bill.discount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between w-56 border-t pt-1 mt-1">
                    <span className="font-bold text-gray-800">Net Amount:</span>
                    <span className="font-bold text-indigo-600">₹{parseFloat(bill.net_amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between w-56">
                    <span className="text-green-700 font-medium">Paid:</span>
                    <span className="text-green-700 font-medium">₹{parseFloat(bill.paid_amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between w-56">
                    <span className="text-red-700 font-bold">Due:</span>
                    <span className="text-red-700 font-bold">₹{parseFloat(bill.due_amount).toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
}

export default BillSummary;
