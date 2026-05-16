import React, { useEffect, useState } from 'react';
import { useParams, Link, useSearchParams, useNavigate } from 'react-router-dom';
import { fetchServiceById, fetchServices } from '../services/api';
import { motion } from 'framer-motion';
import { Star, CheckCircle, ArrowRight, Quote, Info, ShieldCheck, Heart, PartyPopper, Sparkles, Music, Utensils, Camera, Phone, Mail, MapPin, Users, ShoppingCart, Check, Briefcase } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ServiceDetail = () => {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const fromEvent = searchParams.get('fromEvent');
    const { addToCart } = useCart();

    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);

    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [selectedVendorName, setSelectedVendorName] = useState('');

    useEffect(() => {
        const loadService = async () => {
            try {
                setLoading(true);
                const res = await fetchServiceById(id);
                if (res.data) {
                    setService(res.data);
                } else {
                    throw new Error("No data returned");
                }
            } catch (err) {
                console.error("ID fetch failed, trying list match...", err);
                try {
                    const allRes = await fetchServices();
                    const matched = allRes.data.find(s => s.id.toString() === id);
                    if (matched) {
                        setService(matched);
                    }
                } catch (fallbackErr) {
                    console.error("Fallback fetch failed", fallbackErr);
                }
            } finally {
                setLoading(false);
                window.scrollTo(0, 0);
            }
        };
        loadService();
    }, [id]);

    const handleSelectVendor = (vendor) => {
        if (!fromEvent) {
            alert("Please select an event first from the home page to add this vendor to your plan.");
            navigate('/');
            return;
        }

        const cartItem = {
            id: fromEvent, 
            title: fromEvent.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
            slug: fromEvent,
            img: service.imageUrl, 
            selectedServices: {
                [service.serviceName]: vendor
            }
        };

        addToCart(cartItem);
        setSelectedVendorName(vendor.name);
        setShowSuccessModal(true);
    };

    const parseVendors = (vendorsString) => {
        if (!vendorsString) return [];
        return vendorsString.split(',').map(v => {
            const [name, rating, phone, email, image, eventsDone] = v.split('|');
            return { 
                name, 
                rating, 
                phone, 
                email, 
                image: image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
                eventsDone: eventsDone || '50+'
            };
        });
    };

    if (loading) return (
        <div className="pt-40 flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-16 h-16 border-4 border-purple-900 border-t-yellow-500 rounded-full animate-spin mb-4"></div>
            <p className="text-xl font-bold text-purple-900">Loading Premium Details...</p>
        </div>
    );
    
    if (!service) return (
        <div className="pt-40 text-center px-4">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto bg-purple-50 p-12 rounded-[3rem] shadow-xl border-2 border-purple-100"
            >
                <h2 className="text-4xl font-black text-purple-900 mb-4">Oops!</h2>
                <p className="text-gray-600 mb-8 font-medium">We couldn't load the service details. Please restart your backend server to sync the latest data.</p>
                <div className="flex flex-col gap-4">
                    <button onClick={() => window.location.reload()} className="bg-yellow-500 text-purple-900 px-8 py-4 rounded-full font-black text-lg shadow-lg">
                        Retry Loading
                    </button>
                    <Link to="/" className="text-purple-900 font-bold hover:underline">
                        Back to Homepage
                    </Link>
                </div>
            </motion.div>
        </div>
    );

    const serviceIcons = {
        'WEDDING PLANNERS': Heart,
        'BIRTHDAY EVENTS': PartyPopper,
        'DECORATION SERVICES': Sparkles,
        'DJ MUSIC & ENTERTAINMENT': Music,
        'CATERING SERVICES': Utensils,
        'PHOTOGRAPHY & VIDEOGRAPHY': Camera,
    };

    const Icon = serviceIcons[service.serviceName] || Sparkles;

    return (
        <div className="pt-20 min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[70vh] flex items-center overflow-hidden">
                <img 
                    src={service.imageUrl} 
                    alt={service.serviceName} 
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-transparent"></div>
                <div className="container mx-auto px-4 relative z-10 text-white">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Icon className="text-yellow-500 w-10 h-10" />
                            <span className="uppercase tracking-widest font-black text-yellow-500">Premium Service</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                            {service.serviceName}
                        </h1>
                        <p className="text-xl opacity-90 mb-10 leading-relaxed">
                            {service.description}
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <Link to="/booking" className="bg-yellow-500 text-purple-900 px-10 py-5 rounded-full font-black text-xl hover:bg-yellow-400 transition-all flex items-center gap-3 shadow-2xl">
                                Get A Quote <ArrowRight />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-16">
                        {/* Main Content */}
                        <div className="lg:w-2/3">
                            <h2 className="text-4xl font-black text-purple-900 mb-8">Elevate Your Celebration</h2>
                            <p className="text-xl text-gray-600 mb-12 leading-relaxed whitespace-pre-line">
                                {service.fullDetails}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                                <div className="bg-purple-50 p-10 rounded-[3rem] border border-purple-100 shadow-sm">
                                    <h3 className="text-2xl font-black text-purple-900 mb-6 flex items-center gap-3">
                                        <Info className="text-yellow-500" /> What's Included
                                    </h3>
                                    <ul className="space-y-4">
                                        {service.includedServices?.split(',').map(item => (
                                            <li key={item} className="flex items-center gap-4 text-gray-700 font-bold">
                                                <div className="bg-green-100 p-1 rounded-full"><CheckCircle className="text-green-600 w-5 h-5" /></div>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-purple-900 p-10 rounded-[3rem] text-white shadow-xl">
                                    <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                                        <ShieldCheck className="text-yellow-500" /> Why Us?
                                    </h3>
                                    <ul className="space-y-4">
                                        {service.whyChoose?.split(',').map(item => (
                                            <li key={item} className="flex items-center gap-4 font-bold opacity-90">
                                                <Star className="text-yellow-500 w-5 h-5 fill-yellow-500" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Vendors List Section */}
                            {service.vendorsList && (
                                <div className="mb-20">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                                        <h3 className="text-3xl font-black text-purple-900 flex items-center gap-3">
                                            <Users className="text-yellow-500" /> Top Rated Vendors
                                        </h3>
                                        <div className="bg-purple-100 text-purple-900 px-4 py-2 rounded-full text-sm font-black flex items-center gap-2">
                                            <Briefcase className="w-4 h-4" /> Best Price Guaranteed
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 gap-8">
                                        {parseVendors(service.vendorsList).map((vendor, idx) => (
                                            <motion.div 
                                                key={idx}
                                                whileHover={{ y: -5 }}
                                                className="bg-white rounded-[2.5rem] border-2 border-purple-50 shadow-xl overflow-hidden flex flex-col md:flex-row"
                                            >
                                                <div className="md:w-1/3 h-64 md:h-auto relative">
                                                    <img 
                                                        src={vendor.image} 
                                                        alt={vendor.name} 
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div className="absolute top-4 left-4 bg-yellow-500 text-purple-900 px-3 py-1 rounded-full text-xs font-black shadow-lg flex items-center gap-1">
                                                        <Star className="w-3 h-3 fill-purple-900" /> {vendor.rating}
                                                    </div>
                                                </div>
                                                
                                                <div className="p-8 flex-grow">
                                                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                                                        <div>
                                                            <h4 className="text-2xl font-black text-purple-900 mb-1">{vendor.name}</h4>
                                                            <p className="text-green-600 font-bold text-sm flex items-center gap-2">
                                                                <CheckCircle className="w-4 h-4" /> Verified Eventrix Professional
                                                            </p>
                                                        </div>
                                                        <div className="text-right">
                                                            <span className="text-gray-400 text-sm block">Events Completed</span>
                                                            <span className="text-2xl font-black text-purple-900">{vendor.eventsDone}</span>
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                                        <div className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                                            <Phone className="w-5 h-5 text-purple-800" />
                                                            <span className="font-bold text-sm">{vendor.phone}</span>
                                                        </div>
                                                        <div className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                                            <Mail className="w-5 h-5 text-purple-800" />
                                                            <span className="font-bold text-sm truncate">{vendor.email}</span>
                                                        </div>
                                                    </div>
                                                    
                                                    <button 
                                                        onClick={() => handleSelectVendor(vendor)}
                                                        className="w-full bg-purple-900 text-white font-black px-8 py-5 rounded-2xl hover:bg-purple-800 transition-all shadow-xl flex items-center justify-center gap-3 text-lg group"
                                                    >
                                                        <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" /> 
                                                        Select & Add to Cart
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Review Box */}
                            <div className="border-2 border-purple-100 p-10 rounded-[3rem] relative mb-20 bg-gray-50/30">
                                <Quote className="absolute -top-6 -left-6 w-12 h-12 text-yellow-500 bg-white shadow-md rounded-full p-2" />
                                <p className="text-2xl italic text-purple-900 font-medium leading-relaxed mb-6">
                                    {service.exampleReview}
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="flex text-yellow-500">
                                        {[...Array(5)].map((_, i) => <Star key={i} className="fill-yellow-500 w-5 h-5" />)}
                                    </div>
                                    <span className="font-black text-purple-900">{service.rating} / 5 Customer Rating</span>
                                </div>
                            </div>

                            {/* More Images Gallery */}
                            {service.moreImages && (
                                <div>
                                    <h3 className="text-3xl font-black text-purple-900 mb-8">Service Portfolio</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {service.moreImages.split(',').map((img, idx) => (
                                            <motion.div
                                                key={idx}
                                                whileHover={{ scale: 1.02 }}
                                                className="h-80 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white"
                                            >
                                                <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="lg:w-1/3">
                            <div className="sticky top-32">
                                {/* Price Card */}
                                <div className="bg-white shadow-2xl rounded-[3rem] overflow-hidden border border-gray-100 mb-8">
                                    <div className="bg-purple-900 p-8 text-center text-white">
                                        <h3 className="text-2xl font-black">Elite Package Pricing</h3>
                                    </div>
                                    <div className="p-10 text-center">
                                        <div className="mb-6">
                                            <span className="text-gray-400 line-through text-2xl font-bold italic block mb-2">₹{service.price?.toLocaleString()}</span>
                                            <span className="text-5xl font-black text-purple-900">₹{service.offerPrice?.toLocaleString()}</span>
                                        </div>
                                        <p className="text-green-600 font-black text-lg mb-10 bg-green-50 py-3 rounded-full uppercase tracking-wider">
                                            Save {service.price ? Math.round((1 - service.offerPrice/service.price) * 100) : 0}% Today!
                                        </p>
                                        <Link to="/booking" className="block w-full bg-purple-900 text-white font-black py-6 rounded-2xl shadow-xl hover:bg-purple-800 transition-all text-xl mb-4 text-center">
                                            Book This Service
                                        </Link>
                                        <p className="text-sm text-gray-400 font-medium">Verified by Eventrix Quality Assurance.</p>
                                    </div>
                                </div>

                                {/* Contact Card */}
                                <div className="bg-yellow-500 p-10 rounded-[3rem] shadow-xl">
                                    <h4 className="text-2xl font-black text-purple-900 mb-6">Need Assistance?</h4>
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4 text-purple-900">
                                            <Phone className="w-6 h-6" />
                                            <span className="font-black">+91 98765 43210</span>
                                        </div>
                                        <div className="flex items-center gap-4 text-purple-900">
                                            <Mail className="w-6 h-6" />
                                            <span className="font-black">support@eventrix.com</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Success Modal */}
            {showSuccessModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-purple-900/60 backdrop-blur-sm">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl text-center border-4 border-yellow-500"
                    >
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="text-green-600 w-12 h-12" />
                        </div>
                        <h3 className="text-3xl font-black text-purple-900 mb-2">Success!</h3>
                        <p className="text-xl text-gray-600 mb-8 font-medium">
                            <span className="text-purple-900 font-bold">{selectedVendorName}</span> has been added to your plan.
                        </p>
                        <div className="flex flex-col gap-4">
                            <button 
                                onClick={() => navigate('/cart')}
                                className="w-full bg-purple-900 text-white font-black py-5 rounded-2xl text-xl shadow-lg hover:bg-purple-800 transition-all flex items-center justify-center gap-3"
                            >
                                <ShoppingCart className="w-6 h-6" /> Go to Cart
                            </button>
                            <button 
                                onClick={() => navigate(`/events/${fromEvent}`)}
                                className="w-full bg-yellow-500 text-purple-900 font-black py-5 rounded-2xl text-xl shadow-lg hover:bg-yellow-400 transition-all flex items-center justify-center gap-3"
                            >
                                <ArrowRight className="w-6 h-6" /> Select Another Service
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default ServiceDetail;
