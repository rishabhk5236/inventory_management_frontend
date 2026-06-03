import React, { useState, useEffect } from 'react';
import { getOrders, createOrder, getProducts, getCustomers, cancelOrder, completeOrder } from '../api';
import { toast } from 'react-toastify';

export default function OrderManager() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ product_id: '', customer_id: '', quantity: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, productsRes, customersRes] = await Promise.all([
        getOrders(), getProducts(), getCustomers()
      ]);
      setOrders(ordersRes.data);
      setProducts(productsRes.data);
      setCustomers(customersRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createOrder({
        product_id: parseInt(form.product_id, 10),
        customer_id: parseInt(form.customer_id, 10),
        quantity: parseInt(form.quantity, 10),
      });
      setForm({ product_id: '', customer_id: '', quantity: '' });
      fetchData(); // refresh
      toast.success('Order placed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error placing order');
    }
  };

  const handleCancel = async (orderId) => {
    try {
      await cancelOrder(orderId);
      fetchData(); // refresh
      toast.success('Order cancelled successfully!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error cancelling order');
    }
  };

  const handleComplete = async (orderId) => {
    try {
      await completeOrder(orderId);
      fetchData(); // refresh
      toast.success('Order completed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error completing order');
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Order Manager</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <select
          className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white text-gray-800"
          value={form.product_id}
          onChange={e => setForm({ ...form, product_id: e.target.value })}
          required
        >
          <option value="">Select Product</option>
          {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.stock})</option>)}
        </select>

        <select
          className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white text-gray-800"
          value={form.customer_id}
          onChange={e => setForm({ ...form, customer_id: e.target.value })}
          required
        >
          <option value="">Select Customer</option>
          {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <input
          className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
          type="number"
          placeholder="Quantity"
          min="1"
          value={form.quantity}
          onChange={e => setForm({ ...form, quantity: e.target.value })}
          required
        />

        <button className="md:col-span-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition-colors" type="submit">Place Order</button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-700 uppercase text-sm">
              <th className="p-4 border-b">Order ID</th>
              <th className="p-4 border-b">Product</th>
              <th className="p-4 border-b">Customer</th>
              <th className="p-4 border-b">Quantity</th>
              <th className="p-4 border-b">Date</th>
              <th className="p-4 border-b">Status</th>
              <th className="p-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => {
              const product = products.find(p => p.id === o.product_id);
              const customer = customers.find(c => c.id === o.customer_id);
              return (
                <tr key={o.id} className="hover:bg-gray-50 border-b last:border-0 transition-colors text-gray-800">
                  <td className="p-4">{o.id}</td>
                  <td className="p-4">{o.product_id} - {product?.name || 'Unknown'}</td>
                  <td className="p-4">{o.customer_id} - {customer?.name || 'Unknown'}</td>
                  <td className="p-4 font-semibold text-emerald-600">{o.quantity}</td>
                  <td className="p-4 text-sm text-gray-600">{o.order_date ? new Date(o.order_date).toLocaleString() : 'N/A'}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${o.status === 'cancelled' ? 'bg-red-100 text-red-800' : o.status === 'completed' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {o.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleComplete(o.id)}
                          className="text-sm bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded transition-colors"
                        >
                          Complete
                        </button>
                        <button
                          onClick={() => handleCancel(o.id)}
                          className="text-sm bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
