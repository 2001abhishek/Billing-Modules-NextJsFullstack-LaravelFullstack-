'use client';

import { useState } from 'react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
  bill: {
    id: number;
    due_amount: number;
    net_amount: number;
  } | null;
}

export default function PaymentModal({ isOpen, onClose, onPaymentSuccess, bill }: PaymentModalProps) {
  const [amount, setAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !bill) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (parseFloat(amount) > bill.due_amount) {
      alert(`Amount cannot exceed due amount ($${bill.due_amount})`);
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          billId: bill.id,
          amount: parseFloat(amount)
        })
      });

      const data = await res.json();
      
      if (res.ok) {
        alert('Payment recorded successfully');
        setAmount('');
        onPaymentSuccess();
        onClose();
      } else {
        alert(data.error || 'Failed to record payment');
      }
    } catch (error) {
      console.error(error);
      alert('Error recording payment');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
      <div className="bg-white p-5 rounded-lg shadow-xl w-96">
        <h3 className="text-xl font-bold mb-4">Add Payment</h3>
        <p className="mb-4 text-sm text-gray-600">
          Bill #{bill.id} • Due: <span className="font-bold text-red-600">${bill.due_amount.toFixed(2)}</span>
        </p>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Amount</label>
            <input
              type="number"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              max={bill.due_amount}
              min="0.01"
              step="0.01"
              autoFocus
            />
          </div>
          
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Paying...' : 'Pay'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
