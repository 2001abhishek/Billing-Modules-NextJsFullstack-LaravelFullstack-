'use client';

import { useState, useEffect } from 'react';
import BillingForm from '../../components/BillingComponent';

export default function BillingPage() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [customerRes, productRes] = await Promise.all([
          fetch('/api/customers'),
          fetch('/api/products')
        ]);

        if (customerRes.ok && productRes.ok) {
          const customersData = await customerRes.json();
          const productsData = await productRes.json();
          
          setCustomers(customersData);
          setProducts(productsData);
        } else {
          console.error("Failed to fetch data");
        }
      } catch (error) {
        console.error("Error fetching billing data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-xl">Loading Billing System...</div>;
  }

  const handleSaveBill = async (billData: any) => {
    try {
      const res = await fetch('/api/billing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(billData),
      });

      const data = await res.json();

      if (res.ok) {
        alert('Bill saved successfully!');
        window.location.reload(); // Refresh to clean state
      } else {
        alert(data.error || 'Failed to save bill');
      }
    } catch (error) {
      console.error('Error saving bill:', error);
      alert('An error occurred while saving the bill.');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <BillingForm customers={customers} products={products} onSaveBill={handleSaveBill} />
    </div>
  );
}
