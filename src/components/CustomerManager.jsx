import React, { useState, useEffect } from 'react';
import { getCustomers, createCustomer, deleteCustomer } from '../api';
import { toast } from 'react-toastify';

export default function CustomerManager() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await getCustomers();
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCustomer(form);
      setForm({ name: '', email: '' });
      fetchCustomers();
      toast.success('Customer added successfully!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error creating customer');
    }
  };

  const handleDelete = async (customerId) => {
    try {
      await deleteCustomer(customerId);
      fetchCustomers();
      toast.success('Customer removed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error deleting customer');
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Customer Manager</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        <button className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors" type="submit">Add Customer</button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-700 uppercase text-sm">
              <th className="p-4 border-b">ID</th>
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Email</th>
              <th className="p-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id} className="hover:bg-gray-50 border-b last:border-0 transition-colors text-gray-800">
                <td className="p-4">{c.id}</td>
                <td className="p-4 font-medium">{c.name}</td>
                <td className="p-4 text-gray-600">{c.email}</td>
                <td className="p-4">
                  <button 
                    onClick={() => handleDelete(c.id)}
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
