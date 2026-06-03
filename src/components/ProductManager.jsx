import React, { useState, useEffect } from 'react';
import { getProducts, createProduct, deleteProduct } from '../api';
import { toast } from 'react-toastify';

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ sku: '', name: '', price: '', stock: '' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProduct({
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
      });
      setForm({ sku: '', name: '', price: '', stock: '' });
      fetchProducts();
      toast.success('Product added successfully!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error creating product');
    }
  };

  const handleDelete = async (productId) => {
    try {
      await deleteProduct(productId);
      fetchProducts();
      toast.success('Product removed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error deleting product');
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Product Manager</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" placeholder="SKU" value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} required />
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" type="number" step="0.01" placeholder="Price" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} required />
        <button className="md:col-span-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-colors" type="submit">Add Product</button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-700 uppercase text-sm">
              <th className="p-4 border-b">ID</th>
              <th className="p-4 border-b">SKU</th>
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Price</th>
              <th className="p-4 border-b">Stock</th>
              <th className="p-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="hover:bg-gray-50 border-b last:border-0 transition-colors text-gray-800">
                <td className="p-4">{p.id}</td>
                <td className="p-4 font-mono text-sm">{p.sku}</td>
                <td className="p-4">{p.name}</td>
                <td className="p-4">₹{p.price.toFixed(2)}</td>
                <td className="p-4 font-semibold text-purple-600">{p.stock}</td>
                <td className="p-4">
                  <button 
                    onClick={() => handleDelete(p.id)}
                    className="text-sm bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded transition-colors"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
