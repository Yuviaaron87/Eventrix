import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const submitContact = (contactData) => api.post('/contact', contactData);
export const bookEvent = (bookingData) => api.post('/book-event', bookingData);
export const verifyPayment = (paymentData) => api.post('/verify-payment', paymentData);
export const fetchServices = () => api.get('/services');
export const fetchServiceById = (id) => api.get(`/services/${id}`);
export const fetchGallery = (category) => {
    const url = category ? `/gallery?category=${category}` : '/gallery';
    return api.get(url);
};

// Admin APIs
export const fetchAllBookings = () => api.get('/admin/bookings');
export const fetchAllContacts = () => api.get('/admin/contacts');

export default api;
