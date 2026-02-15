import React, { useState, useEffect } from 'react';
import api from '../../api';
import PageHeader from '../shared/PageHeader';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            fetchProducts();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <PageHeader title="Product Management" />
            <ProductForm onProductAdded={fetchProducts} />
            <ProductTable products={products} loading={loading} onDelete={handleDelete} />
        </div>
    );
}

export default ProductList;
