import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

export const companyService = {
    get: () => api.get('/company'),
    update: (data) => api.post('/company', data),
};

export const clientService = {
    getAll: () => api.get('/clients'),
    create: (data) => api.post('/clients', data),
    update: (id, data) => api.put(`/clients/${id}`, data),
    delete: (id) => api.delete(`/clients/${id}`),
};

export const productService = {
    getAll: () => api.get('/products'),
    create: (data) => api.post('/products', data),
    update: (id, data) => api.put(`/products/${id}`, data),
    delete: (id) => api.delete(`/products/${id}`),
};

export const invoiceService = {
    getAll: () => api.get('/invoices'),
    getById: (id) => api.get(`/invoices/${id}`),
    create: (data) => api.post('/invoices', data),
    delete: (id) => api.delete(`/invoices/${id}`),
};

export default api;
