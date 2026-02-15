'use client';

import { useState, useEffect } from 'react';
import PaymentModal from '../../components/PaymentModal';

interface Bill {
  id: number;
  bill_date: string;
  customer_name: string;
  net_amount: number;
  paid_amount: number;
  due_amount: number;
  payment_status: string;
}

export default function BillListPage() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchBills = async () => {
    try {
      const res = await fetch('/api/billing');
      if (res.ok) {
        const data = await res.json();
        // Ensure numbers are numbers (sometimes MySQL driver returns strings for decimals)
        const formattedData = data.map((b: any) => ({
          ...b,
          net_amount: Number(b.net_amount),
          paid_amount: Number(b.paid_amount),
          due_amount: Number(b.due_amount)
        }));
        setBills(formattedData);
      }
    } catch (error) {
      console.error('Error fetching bills:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const openPaymentModal = (bill: Bill) => {
    setSelectedBill(bill);
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Bill History</h1>
      
      <div className="bg-white shadow-md rounded overflow-x-auto">
        <table className="min-w-full leading-normal">
          <thead>
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Bill #</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Customer</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Net Amount</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Paid</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Due</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={8} className="p-4 text-center">Loading...</td></tr>
            ) : bills.length === 0 ? (
              <tr><td colSpan={8} className="p-4 text-center">No bills found</td></tr>
            ) : (
              bills.map((bill) => (
                <tr key={bill.id}>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">{bill.id}</td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">{bill.customer_name}</td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">{new Date(bill.bill_date).toLocaleDateString()}</td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right font-medium">${bill.net_amount.toFixed(2)}</td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right text-green-600">
                    {bill.paid_amount > 0 ? `$${bill.paid_amount.toFixed(2)}` : '-'}
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right text-red-600 font-bold">
                    {bill.due_amount > 0 ? `$${bill.due_amount.toFixed(2)}` : '-'}
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-center">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${bill.payment_status === 'Paid' ? 'bg-green-100 text-green-800' : 
                        bill.payment_status === 'Partial Paid' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-red-100 text-red-800'}`}>
                      {bill.payment_status}
                    </span>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-center">
                    {bill.due_amount > 0 && (
                      <button 
                        onClick={() => openPaymentModal(bill)}
                        className="bg-blue-500 hover:bg-blue-700 text-white text-xs font-bold py-1 px-3 rounded"
                      >
                        Add Pay
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <PaymentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPaymentSuccess={fetchBills}
        bill={selectedBill}
      />
    </div>
  );
}
