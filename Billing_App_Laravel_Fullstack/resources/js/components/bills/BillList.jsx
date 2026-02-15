import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import PageHeader from '../shared/PageHeader';
import StatusBadge from '../shared/StatusBadge';
import DataTable from '../shared/DataTable';

const columns = [
    { label: 'Bill Number' },
    { label: 'Customer' },
    { label: 'Bill Date' },
    { label: 'Net Amount', align: 'right' },
    { label: 'Paid', align: 'right' },
    { label: 'Due', align: 'right' },
    { label: 'Status', align: 'center' },
    { label: 'Actions', align: 'right' },
];

function BillList() {
    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBills = async () => {
            try {
                const res = await api.get('/bills');
                setBills(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBills();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this bill?')) return;
        try {
            await api.delete(`/bills/${id}`);
            setBills(bills.filter(b => b.id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <PageHeader title="Bill List">
                <Link
                    to="/bills/create"
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors font-medium text-sm"
                >
                    + Create New Bill
                </Link>
            </PageHeader>

            <DataTable columns={columns} loading={loading} emptyMessage="No bills found.">
                {bills.length > 0 &&
                    bills.map((bill) => (
                        <tr key={bill.id} className="hover:bg-gray-50">
                            <td className="px-4 py-4 text-sm font-medium text-indigo-600">
                                <Link to={`/bills/${bill.id}`} className="hover:underline">{bill.bill_number}</Link>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">{bill.customer_name}</td>
                            <td className="px-4 py-4 text-sm text-gray-600">{bill.bill_date}</td>
                            <td className="px-4 py-4 text-sm text-gray-900 text-right">₹{parseFloat(bill.net_amount).toFixed(2)}</td>
                            <td className="px-4 py-4 text-sm text-green-600 text-right">₹{parseFloat(bill.paid_amount).toFixed(2)}</td>
                            <td className="px-4 py-4 text-sm text-red-600 text-right font-medium">₹{parseFloat(bill.due_amount).toFixed(2)}</td>
                            <td className="px-4 py-4 text-center"><StatusBadge status={bill.payment_status} /></td>
                            <td className="px-4 py-4 text-right">
                                <Link to={`/bills/${bill.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm mr-3">View</Link>
                                <button onClick={() => handleDelete(bill.id)} className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                            </td>
                        </tr>
                    ))
                }
            </DataTable>
        </div>
    );
}

export default BillList;
