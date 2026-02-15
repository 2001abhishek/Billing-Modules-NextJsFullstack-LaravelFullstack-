'use client';

import { useState, useEffect } from 'react';

// Types (should ideally be shared)
interface Customer {
  id: string | number;
  name: string;
  mobile: string;
}

interface Product {
  id: string | number;
  name: string;
  price: number;
}

interface BillItem {
  productId: string | number;
  productName: string;
  quantity: number;
  rate: number;
  total: number;
}

interface BillingFormProps {
  customers: Customer[];
  products: Product[];
  onSaveBill: (billData: any) => Promise<void>;
}

export default function BillingForm({ customers, products, onSaveBill }: BillingFormProps) {
  // Bill Header State
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | number>('');
  const [billDate, setBillDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Item Entry State
  const [selectedProductId, setSelectedProductId] = useState<string | number>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [rate, setRate] = useState<number>(0);
  
  // Bill Items State
  const [items, setItems] = useState<BillItem[]>([]);
  
  // Bill Footer State
  const [discount, setDiscount] = useState<number>(0);
  const [paymentStatus, setPaymentStatus] = useState<string>('Unpaid');

  // Computed Values
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const netAmount = Math.max(0, subtotal - discount);

  // Update rate when product is selected
  useEffect(() => {
    if (selectedProductId) {
      const product = products.find(p => p.id == selectedProductId); // loose equality for string/number mix
      if (product) {
        setRate(product.price);
      }
    } else {
      setRate(0);
    }
  }, [selectedProductId, products]);

  const handleAddItem = () => {
    if (!selectedProductId) return;
    
    const product = products.find(p => p.id == selectedProductId);
    if (!product) return;

    if (quantity <= 0) {
      alert("Quantity must be greater than 0");
      return;
    }

    const newItem: BillItem = {
      productId: product.id,
      productName: product.name,
      quantity: quantity,
      rate: rate,
      total: quantity * rate
    };

    setItems([...items, newItem]);
    
    // Reset item entry
    setSelectedProductId('');
    setQuantity(1);
    setRate(0);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const handleSaveBill = () => {
    if (!selectedCustomerId) {
      alert("Please select a customer");
      return;
    }
    if (items.length === 0) {
      alert("Please add at least one item");
      return;
    }

    const billData = {
      customerId: selectedCustomerId,
      billDate,
      items,
      subtotal,
      discount,
      netAmount,
      paymentStatus
    };

    onSaveBill(billData);
  };

  return (
    <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Create New Bill</h2>
      
      {/* Header Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">Customer</label>
          <select 
            className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={selectedCustomerId}
            onChange={(e) => setSelectedCustomerId(e.target.value)}
          >
            <option value="">Select Customer</option>
            {customers.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.mobile})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">Bill Date</label>
          <input 
            type="date"
            className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={billDate}
            onChange={(e) => setBillDate(e.target.value)}
          />
        </div>
      </div>

      {/* Item Entry Section */}
      <div className="bg-gray-100 p-4 rounded mb-6">
        <h3 className="text-lg font-semibold mb-3">Add Items</h3>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label className="block text-gray-700 text-xs font-bold mb-1">Product</label>
            <select 
              className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
            >
              <option value="">Select Product</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-gray-700 text-xs font-bold mb-1">Rate</label>
            <input 
              type="number"
              className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none bg-gray-200"
              value={rate}
              readOnly
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-gray-700 text-xs font-bold mb-1">Qty</label>
            <input 
              type="number"
              className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
              min="1"
            />
          </div>
          <div className="md:col-span-2">
             <label className="block text-gray-700 text-xs font-bold mb-1">Total</label>
             <div className="py-2 px-3 text-gray-700 font-bold">
               ${(rate * quantity).toFixed(2)}
             </div>
          </div>
          <div className="md:col-span-2">
            <button 
              onClick={handleAddItem}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Items List */}
      <div className="mb-6 overflow-x-auto">
        <table className="min-w-full leading-normal">
          <thead>
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Product</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Rate</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Qty</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Total</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">{item.productName}</td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right">${item.rate.toFixed(2)}</td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right">{item.quantity}</td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right font-bold">${item.total.toFixed(2)}</td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-center">
                  <button onClick={() => handleRemoveItem(index)} className="text-red-600 hover:text-red-900">Remove</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-center text-gray-500">No items added yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Section */}
      <div className="border-t pt-4">
        <div className="flex justify-end mb-2">
          <div className="w-64 flex justify-between">
            <span className="font-semibold">Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
        <div className="flex justify-end mb-2 items-center">
          <div className="w-64 flex justify-between items-center">
            <span className="font-semibold">Discount:</span>
            <input 
              type="number"
              className="shadow border rounded w-24 py-1 px-2 text-right text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={discount}
              onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
              min="0"
            />
          </div>
        </div>
        <div className="flex justify-end mb-4">
          <div className="w-64 flex justify-between text-xl font-bold">
            <span>Net Amount:</span>
            <span>${netAmount.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
           <div>
             <label className="block text-gray-700 text-sm font-bold mb-2">Payment Status</label>
             <select 
               className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
               value={paymentStatus}
               onChange={(e) => setPaymentStatus(e.target.value)}
             >
               <option value="Unpaid">Unpaid</option>
               <option value="Partial Paid">Partial Paid</option>
               <option value="Paid">Paid</option>
             </select>
           </div>
           <div className="text-right">
             <button 
               onClick={handleSaveBill}
               className="bg-purple-600 hover:bg-purple-800 text-white font-bold py-3 px-6 rounded focus:outline-none focus:shadow-outline transform transition hover:scale-105"
             >
               Save Bill
             </button>
           </div>
        </div>
      </div>
    </div>
  );
}
