import React, { useState } from 'react';
import api from '../../api';
import Card from '../shared/Card';
import FormInput from '../shared/FormInput';
import ErrorAlert from '../shared/ErrorAlert';

function ProductForm({ onProductAdded }) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.post('/products', { name, price: parseFloat(price) });
            setName('');
            setPrice('');
            onProductAdded();
        } catch (err) {
            if (err.response?.data?.errors) {
                setError(Object.values(err.response.data.errors).flat().join(', '));
            } else {
                setError('Something went wrong.');
            }
        }
    };

    return (
        <Card title="Add Product" className="mb-6">
            <ErrorAlert message={error} />
            <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end">
                <FormInput
                    label="Product Name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Product name"
                />
                <FormInput
                    label="Price"
                    required
                    type="number"
                    step="0.01"
                    min="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.00"
                />
                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors font-medium"
                >
                    Add Product
                </button>
            </form>
        </Card>
    );
}

export default ProductForm;
