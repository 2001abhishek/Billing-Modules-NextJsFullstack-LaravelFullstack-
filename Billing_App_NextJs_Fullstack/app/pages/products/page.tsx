'use client';

import { useState, useEffect } from 'react';
import { ProductForm, ProductList } from '../../components/ProductComponents';

interface Product {
  id: string;
  name: string;
  price: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      const mappedData = data.map((item: any) => ({
        id: item.id || item._id,
        name: item.name,
        price: item.price
      }));
      setProducts(mappedData);
    } catch (error) {
      console.error(error);
      alert('Error loading products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (newProduct: Omit<Product, 'id'>) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Failed to add product');
        return;
      }

      const addedProduct = {
        id: data.id || data._id,
        name: data.name,
        price: data.price
      };
      setProducts([addedProduct, ...products]);
    } catch (error) {
      console.error(error);
      alert('Error adding product');
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-1/3">
        <ProductForm onAddProduct={handleAddProduct} />
      </div>
      <div className="w-full md:w-2/3">
        {loading ? <p>Loading products...</p> : <ProductList products={products} />}
      </div>
    </div>
  );
}
