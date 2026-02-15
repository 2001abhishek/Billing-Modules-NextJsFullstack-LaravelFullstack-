import React, { useState } from 'react';
import api from '../../api';
import Card from '../shared/Card';
import FormInput from '../shared/FormInput';
import ErrorAlert from '../shared/ErrorAlert';

function CustomerForm({ onCustomerAdded }) {
    const [name, setName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.post('/customers', { name, mobile_number: mobileNumber });
            setName('');
            setMobileNumber('');
            onCustomerAdded();
        } catch (err) {
            if (err.response?.data?.errors) {
                setError(Object.values(err.response.data.errors).flat().join(', '));
            } else {
                setError('Something went wrong.');
            }
        }
    };

    return (
        <Card title="Add Customer" className="mb-6">
            <ErrorAlert message={error} />
            <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end">
                <FormInput
                    label="Name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Customer name"
                />
                <FormInput
                    label="Mobile Number"
                    required
                    type="text"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Mobile number"
                />
                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors font-medium"
                >
                    Add Customer
                </button>
            </form>
        </Card>
    );
}

export default CustomerForm;
