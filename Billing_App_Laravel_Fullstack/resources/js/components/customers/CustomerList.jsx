import React, { useState, useEffect } from 'react';
import api from '../../api';
import PageHeader from '../shared/PageHeader';
import CustomerForm from './CustomerForm';
import CustomerTable from './CustomerTable';

function CustomerList() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCustomers = async () => {
        try {
            const res = await api.get('/customers');
            setCustomers(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this customer?')) return;
        try {
            await api.delete(`/customers/${id}`);
            fetchCustomers();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <PageHeader title="Customer Management" />
            <CustomerForm onCustomerAdded={fetchCustomers} />
            <CustomerTable customers={customers} loading={loading} onDelete={handleDelete} />
        </div>
    );
}

export default CustomerList;
