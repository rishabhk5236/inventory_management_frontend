import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductManager from './components/ProductManager';
import CustomerManager from './components/CustomerManager';
import OrderManager from './components/OrderManager';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <ToastContainer position="bottom-left" autoClose={3000} />
        <nav className="bg-indigo-600 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="font-bold text-xl tracking-tight">Inventory Assessment</span>
              </div>
              <div className="flex space-x-4">
                <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 transition-colors">Products</Link>
                <Link to="/customers" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 transition-colors">Customers</Link>
                <Link to="/orders" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 transition-colors">Orders</Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<ProductManager />} />
            <Route path="/customers" element={<CustomerManager />} />
            <Route path="/orders" element={<OrderManager />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
