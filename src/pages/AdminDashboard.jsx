import React, { useEffect, useState } from 'react';
import { fetchAllBookings, fetchAllContacts } from '../services/api';
import { motion } from 'framer-motion';
import { Calendar, User, Mail, Phone, Clock, MessageSquare, ClipboardList, Package, CheckCircle, Search, RefreshCw, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('bookings');
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Simple auth check
        if (localStorage.getItem('isAdmin') !== 'true') {
            navigate('/admin-login');
            return;
        }
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [bookingRes, contactRes] = await Promise.all([
                fetchAllBookings(),
                fetchAllContacts()
            ]);
            setBookings(bookingRes.data);
            setContacts(contactRes.data);
        } catch (err) {
            console.error('Error loading admin data', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        window.dispatchEvent(new Event('authChange'));
        navigate('/');
    };

    const filteredBookings = bookings.filter(b => 
        b.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        b.serviceType?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredContacts = contacts.filter(c => 
        c.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24">
                <RefreshCw className="w-12 h-12 text-purple-900 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-28 pb-20">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-purple-900">Admin Dashboard</h1>
                        <p className="text-gray-500 mt-2 font-medium">Welcome back, Admin. Here's what's happening today.</p>
                    </div>
                    <div className="flex gap-4">
                        <button 
                            onClick={loadData}
                            className="p-4 bg-white rounded-2xl shadow-md text-purple-900 hover:bg-purple-50 transition-colors"
                        >
                            <RefreshCw className="w-6 h-6" />
                        </button>
                        <button 
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-red-100 text-red-600 px-6 py-4 rounded-2xl font-black hover:bg-red-200 transition-colors"
                        >
                            <LogOut className="w-5 h-5" /> Logout
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-3xl shadow-xl border-b-8 border-purple-800">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-2">Total Bookings</p>
                                <h3 className="text-5xl font-black text-purple-900">{bookings.length}</h3>
                            </div>
                            <div className="p-4 bg-purple-100 rounded-2xl text-purple-800">
                                <ClipboardList className="w-8 h-8" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-3xl shadow-xl border-b-8 border-yellow-500">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-2">Total Contacts</p>
                                <h3 className="text-5xl font-black text-purple-900">{contacts.length}</h3>
                            </div>
                            <div className="p-4 bg-yellow-100 rounded-2xl text-yellow-600">
                                <User className="w-8 h-8" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-3xl shadow-xl border-b-8 border-green-500">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-2">Pending Inquiries</p>
                                <h3 className="text-5xl font-black text-purple-900">{contacts.length + bookings.length}</h3>
                            </div>
                            <div className="p-4 bg-green-100 rounded-2xl text-green-600">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Controls */}
                <div className="bg-white p-6 rounded-3xl shadow-lg mb-8 flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="flex gap-2 p-1 bg-gray-100 rounded-2xl w-full md:w-auto">
                        <button 
                            onClick={() => setActiveTab('bookings')}
                            className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'bookings' ? 'bg-purple-900 text-white shadow-lg' : 'text-gray-600 hover:bg-gray-200'}`}
                        >
                            Bookings
                        </button>
                        <button 
                            onClick={() => setActiveTab('contacts')}
                            className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'contacts' ? 'bg-purple-900 text-white shadow-lg' : 'text-gray-600 hover:bg-gray-200'}`}
                        >
                            Contacts
                        </button>
                    </div>

                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input 
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-6 py-4 bg-gray-100 rounded-2xl outline-none focus:ring-2 ring-purple-500/20 font-medium"
                        />
                    </div>
                </div>

                {/* Data Table/Grid */}
                <div className="space-y-6">
                    {activeTab === 'bookings' ? (
                        filteredBookings.length > 0 ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {filteredBookings.map((booking, idx) => (
                                    <motion.div 
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        key={booking.id} 
                                        className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all border-l-8 border-purple-800"
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-900">
                                                    <Package className="w-8 h-8" />
                                                </div>
                                                <div>
                                                    <h4 className="text-2xl font-black text-purple-900">{booking.name}</h4>
                                                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter">
                                                        {booking.serviceType}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="text-gray-400 flex items-center gap-2 font-bold text-sm">
                                                <Calendar className="w-4 h-4" /> {booking.eventDate}
                                            </p>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100 mb-6">
                                            <div className="flex items-center gap-3 text-gray-600">
                                                <Mail className="w-5 h-5 text-purple-500" />
                                                <span className="font-semibold text-sm truncate">{booking.email}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-600">
                                                <Phone className="w-5 h-5 text-purple-500" />
                                                <span className="font-semibold text-sm">{booking.phone}</span>
                                            </div>
                                        </div>

                                        {booking.specialRequirements && (
                                            <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
                                                <p className="text-xs font-black text-purple-900 uppercase tracking-widest mb-3 flex items-center gap-2">
                                                    <MessageSquare className="w-4 h-4 text-yellow-500" /> Selected Services & Vendors
                                                </p>
                                                <p className="text-sm font-bold text-purple-800 leading-relaxed whitespace-pre-line italic">
                                                    "{booking.specialRequirements}"
                                                </p>
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white p-20 rounded-3xl text-center shadow-xl">
                                <ClipboardList className="w-20 h-20 text-gray-200 mx-auto mb-6" />
                                <h3 className="text-2xl font-black text-purple-900">No Bookings Found</h3>
                                <p className="text-gray-500 mt-2">Try adjusting your search criteria.</p>
                            </div>
                        )
                    ) : (
                        filteredContacts.length > 0 ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {filteredContacts.map((contact, idx) => (
                                    <motion.div 
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        key={contact.id} 
                                        className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all border-l-8 border-yellow-500"
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center text-yellow-600">
                                                    <User className="w-8 h-8" />
                                                </div>
                                                <h4 className="text-2xl font-black text-purple-900">{contact.name}</h4>
                                            </div>
                                            <p className="text-gray-400 flex items-center gap-2 font-bold text-sm">
                                                <Clock className="w-4 h-4" /> Recently
                                            </p>
                                        </div>
                                        
                                        <div className="space-y-4 pt-6 border-t border-gray-100">
                                            <div className="flex items-center gap-3 text-gray-600">
                                                <Mail className="w-5 h-5 text-yellow-500" />
                                                <span className="font-semibold text-sm">{contact.email}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-600 bg-gray-50 p-4 rounded-2xl">
                                                <MessageSquare className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                                                <p className="text-sm font-medium leading-relaxed italic">"{contact.message}"</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white p-20 rounded-3xl text-center shadow-xl">
                                <User className="w-20 h-20 text-gray-200 mx-auto mb-6" />
                                <h3 className="text-2xl font-black text-purple-900">No Contacts Found</h3>
                                <p className="text-gray-500 mt-2">Try adjusting your search criteria.</p>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
