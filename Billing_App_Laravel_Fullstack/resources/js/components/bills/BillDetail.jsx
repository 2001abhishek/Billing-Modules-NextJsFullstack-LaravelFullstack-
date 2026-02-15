import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api';
import PageHeader from '../shared/PageHeader';
import BillHeader from './BillHeader';
import BillItemsTable from './BillItemsTable';
import BillSummary from './BillSummary';
import PaymentHistory from './PaymentHistory';
import PaymentForm from './PaymentForm';

function BillDetail() {
    const { id } = useParams();
    const [bill, setBill] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchBill = async () => {
        try {
            const res = await api.get(`/bills/${id}`);
            setBill(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBill();
    }, [id]);

    if (loading) return <div className="text-center py-8 text-gray-500">Loading...</div>;
    if (!bill) return <div className="text-center py-8 text-red-500">Bill not found.</div>;

    return (
        <div>
            <PageHeader title="Bill Details">
                <Link to="/bills" className="text-indigo-600 hover:text-indigo-800 font-medium text-sm">
                    ← Back to Bills
                </Link>
            </PageHeader>

            <BillHeader bill={bill} />

            {/* Items + Summary */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-700">Items</h3>
                </div>
                <BillItemsTable items={bill.items} />
                <BillSummary bill={bill} />
            </div>

            {/* Payments Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PaymentHistory payments={bill.payments} />
                {bill.payment_status !== 'Paid' && (
                    <PaymentForm billId={bill.id} dueAmount={bill.due_amount} onPaymentAdded={fetchBill} />
                )}
            </div>
        </div>
    );
}

export default BillDetail;
