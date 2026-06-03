import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
});

export const getProducts = () => api.get('/products/');
export const createProduct = (data) => api.post('/products/', data);

export const getCustomers = () => api.get('/customers/');
export const createCustomer = (data) => api.post('/customers/', data);

export const getOrders = () => api.get('/orders/');
export const createOrder = (data) => api.post('/orders/', data);
export const cancelOrder = (orderId) => api.put(`/orders/${orderId}/cancel`);
export const completeOrder = (orderId) => api.put(`/orders/${orderId}/complete`);

export const deleteProduct = (productId) => api.delete(`/products/${productId}`);
export const deleteCustomer = (customerId) => api.delete(`/customers/${customerId}`);

export default api;
