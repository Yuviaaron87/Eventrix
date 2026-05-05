import React, { useState, useEffect } from 'react';
import { bookEvent, verifyPayment } from '../services/api';
import { motion } from 'framer-motion';
import { Calendar, User, Mail, Phone, MapPin, Users, MessageSquare, Send, ShoppingBag, CheckCircle, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Booking = () => {
    const { cartItems } = useCart();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        eventType: cartItems.length > 0 ? cartItems[0].title : 'Wedding',
        eventDate: '',
        location: '',
        guests: 50,
        specialRequirements: cartItems.length > 0 ? 
            cartItems.map(item => {
                const vendors = Object.entries(item.selectedServices || {})
                    .map(([s, v]) => `${s}: ${v.name}`)
                    .join(', ');
                return `${item.title} (${vendors})`;
            }).join('; ') : '',
    });

    const [status, setStatus] = useState({ type: '', message: '' });

    useEffect(() => {
        if (cartItems.length > 0) {
            const eventDetails = cartItems.map(item => {
                const vendors = Object.entries(item.selectedServices || {})
                    .map(([s, v]) => `${s}: ${v.name}`)
                    .join(', ');
                return `${item.title} -> ${vendors}`;
            }).join('\n');
            
            setFormData(prev => ({
                ...prev,
                eventType: cartItems[0].title,
                specialRequirements: `Selected Plan:\n${eventDetails}`
            }));
        }
    }, [cartItems]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePayment = (booking) => {
        const options = {
            key: "YOUR_KEY_ID", // Enter the Key ID generated from the Dashboard
            amount: booking.amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
            currency: "INR",
            name: "Eventrix",
            description: `Payment for ${booking.eventType} booking`,
            image: "https://vitejs.dev/logo.svg",
            order_id: booking.razorpayOrderId,
            handler: async function (response) {
                try {
                    const result = await verifyPayment({
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature
                    });
                    if (result.data.status === 'success') {
                        setStatus({ type: 'success', message: 'Payment successful! Your booking is confirmed.' });
                    } else {
                        setStatus({ type: 'error', message: 'Payment verification failed. Please contact support.' });
                    }
                } catch (err) {
                    setStatus({ type: 'error', message: 'Error verifying payment. Please try again.' });
                }
            },
            prefill: {
                name: booking.name,
                email: booking.email,
                contact: booking.phone
            },
            notes: {
                address: booking.location
            },
            theme: {
                color: "#581c87"
            }
        };

        const rzp1 = new window.Razorpay(options);
        rzp1.on('payment.failed', function (response) {
            setStatus({ type: 'error', message: `Payment failed: ${response.error.description}` });
        });
        rzp1.open();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'info', message: 'Processing your booking...' });
        try {
            const response = await bookEvent(formData);
            const booking = response.data;
            
            if (booking.razorpayOrderId) {
                handlePayment(booking);
                setFormData({
                    name: '', email: '', phone: '', eventType: 'Wedding', eventDate: '', location: '', guests: 50, specialRequirements: ''
                });
            } else {
                setStatus({ type: 'success', message: 'Booking request sent successfully! We will contact you soon.' });
            }
        } catch (err) {
            setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
        }
    };

    return (
        <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
                    <div className="md:w-1/3 bg-purple-900 text-white p-12 overflow-y-auto max-h-[90vh]">
                        <h2 className="text-3xl font-bold mb-6">Book Your Event</h2>
                        
                        {cartItems.length > 0 && (
                            <div className="mb-10 bg-white/10 p-6 rounded-2xl border border-white/20">
                                <h3 className="text-lg font-black text-yellow-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <ShoppingBag className="w-5 h-5" /> Your Selections
                                </h3>
                                <div className="space-y-6">
                                    {cartItems.map((item, idx) => (
                                        <div key={idx} className="border-b border-white/10 pb-4 last:border-0">
                                            <p className="font-black text-white mb-2">{item.title}</p>
                                            <div className="space-y-1">
                                                {Object.entries(item.selectedServices || {}).map(([s, v]) => (
                                                    <p key={s} className="text-xs text-purple-200 flex items-center gap-2">
                                                        <CheckCircle className="w-3 h-3 text-green-400" />
                                                        {s}: <span className="text-white">{v.name}</span>
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <p className="mb-8 opacity-80">Tell us about your dream event and let us make it a reality.</p>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <Phone className="text-yellow-500" />
                                <span>+1 234 567 890</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="text-yellow-500" />
                                <span>info@eventrix.com</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <MapPin className="text-yellow-500" />
                                <span>123 Event St, Celebration City</span>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-2/3 p-12">
                        {status.message && (
                            <div className={`p-4 rounded-xl mb-6 font-bold ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {status.message}
                            </div>
                        )}
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative">
                                <label className="block text-gray-700 font-bold mb-2">Full Name</label>
                                <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors">
                                    <User className="text-gray-400 mr-2" />
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full py-2 outline-none" placeholder="John Doe" />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="block text-gray-700 font-bold mb-2">Email Address</label>
                                <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors">
                                    <Mail className="text-gray-400 mr-2" />
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full py-2 outline-none" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="block text-gray-700 font-bold mb-2">Phone Number</label>
                                <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors">
                                    <Phone className="text-gray-400 mr-2" />
                                    <input type="text" name="phone" value={formData.phone} onChange={handleChange} required className="w-full py-2 outline-none" placeholder="+1..." />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="block text-gray-700 font-bold mb-2">Event Date</label>
                                <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors">
                                    <Calendar className="text-gray-400 mr-2" />
                                    <input type="date" name="eventDate" value={formData.eventDate} onChange={handleChange} required className="w-full py-2 outline-none" />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="block text-gray-700 font-bold mb-2">Location</label>
                                <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors">
                                    <MapPin className="text-gray-400 mr-2" />
                                    <input type="text" name="location" value={formData.location} onChange={handleChange} required className="w-full py-2 outline-none" placeholder="Venue Address" />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="block text-gray-700 font-bold mb-2" >Event Type</label>
                                <select name="eventType" value={formData.eventType} onChange={handleChange} className="w-full py-2 outline-none border-b-2 border-gray-200">
                                    <option>Wedding</option>
                                    <option>Corporate</option>
                                    <option>Birthday</option>
                                    <option>College Function</option>
                                </select>
                            </div>
                            <div className="relative">
                                <label className="block text-gray-700 font-bold mb-2">Guests</label>
                                <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors">
                                    <Users className="text-gray-400 mr-2" />
                                    <input type="number" name="guests" value={formData.guests} onChange={handleChange} required className="w-full py-2 outline-none" />
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 font-bold mb-2">Special Requirements</label>
                                <div className="flex items-start border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors">
                                    <MessageSquare className="text-gray-400 mr-2 mt-2" />
                                    <textarea name="specialRequirements" value={formData.specialRequirements} onChange={handleChange} className="w-full py-2 outline-none h-24 resize-none" placeholder="Any specific details..."></textarea>
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit" 
                                    className="w-full btn-primary flex items-center justify-center gap-2"
                                >
                                    <Send className="w-5 h-5" /> Send Booking Request
                                </motion.button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
