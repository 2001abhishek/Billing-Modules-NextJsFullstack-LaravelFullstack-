'use client';

import { useState, useEffect } from 'react';
import { CustomerForm, CustomerList } from '../../components/CustomerComponents';

interface Customer {
  id: string; // Will store the MongoDB _id
  name: string;
  mobile: string;
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await fetch('/api/customers');
      if (!res.ok) throw new Error('Failed to fetch customers');
      const data = await res.json();
      // Map id to id for frontend consistency
      const mappedData = data.map((item: any) => ({
        id: item.id || item._id,
        name: item.name,
        mobile: item.mobile
      }));
      setCustomers(mappedData);
    } catch (error) {
      console.error(error);
      alert('Error loading customers');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCustomer = async (newCustomer: Omit<Customer, 'id'>) => {
    try {
      const res = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newCustomer),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Failed to add customer');
        return;
      }

      // Add to local state (could also re-fetch)
      const addedCustomer = {
        id: data.id || data._id,
        name: data.name,
        mobile: data.mobile
      };
      setCustomers([addedCustomer, ...customers]);
    } catch (error) {
      console.error(error);
      alert('Error adding customer');
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-1/3">
        <CustomerForm onAddCustomer={handleAddCustomer} />
      </div>
      <div className="w-full md:w-2/3">
        {loading ? <p>Loading customers...</p> : <CustomerList customers={customers} />}
      </div>
    </div>
  );
}
