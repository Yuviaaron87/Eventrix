import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, ArrowRight, Heart, PartyPopper, Briefcase, GraduationCap, Users, Music } from 'lucide-react';

const iconMap = {
    'wedding-planners': Heart,
    'birthday-events': PartyPopper,
    'corporate-events': Briefcase,
    'college-events': GraduationCap,
    'private-events': Users,
    'reception-events': Music
};

const Cart = () => {
    const { cartItems, removeFromCart, clearCart } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="pt-40 pb-20 min-h-screen bg-white">
                <div className="container mx-auto px-4 text-center">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-md mx-auto"
                    >
                        <div className="bg-purple-50 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8">
                            <ShoppingBag className="w-16 h-16 text-purple-900 opacity-20" />
                        </div>
                        <h2 className="text-4xl font-black text-purple-900 mb-4">Your Cart is Empty</h2>
                        <p className="text-gray-600 mb-10 font-medium">Looks like you haven't planned any events yet. Let's start something extraordinary!</p>
                        <Link 
                            to="/" 
                            className="inline-flex items-center gap-3 bg-purple-900 text-white px-10 py-5 rounded-full font-black text-xl hover:bg-purple-800 transition-all shadow-xl"
                        >
                            Explore Events <ArrowRight />
                        </Link>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-24 min-h-screen bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Cart Items */}
                    <div className="lg:w-2/3">
                        <div className="flex items-center justify-between mb-10">
                            <h1 className="text-4xl font-black text-purple-900">Your Event Plan ({cartItems.length})</h1>
                            <button 
                                onClick={clearCart}
                                className="text-red-500 font-bold hover:underline flex items-center gap-2"
                            >
                                <Trash2 className="w-5 h-5" /> Clear All
                            </button>
                        </div>

                        <div className="space-y-6">
                            <AnimatePresence>
                                {cartItems.map((item) => {
                                    const Icon = iconMap[item.id] || Heart;
                                    return (
                                        <motion.div 
                                            key={item.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="bg-white p-8 rounded-[3rem] shadow-xl border-2 border-transparent hover:border-purple-100 transition-all flex flex-col md:flex-row gap-8 items-center"
                                        >
                                            <div className="w-full md:w-48 h-48 rounded-[2rem] overflow-hidden shadow-lg">
                                                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                                            </div>

                                            <div className="flex-grow text-center md:text-left">
                                                <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                                                    <div className="bg-purple-100 p-2 rounded-xl">
                                                        <Icon className="text-purple-900 w-6 h-6" />
                                                    </div>
                                                    <span className="text-purple-900 font-black uppercase tracking-widest text-sm">Premium Event</span>
                                                </div>
                                                <h3 className="text-3xl font-black text-purple-900 mb-4">{item.title}</h3>

                                                {item.selectedServices && (
                                                    <div className="mt-4 mb-4">
                                                        <p className="text-sm font-bold text-gray-400 uppercase mb-3">Customized Services & Vendors:</p>
                                                        <div className="flex flex-wrap gap-3">
                                                            {Object.entries(item.selectedServices).map(([service, vendor]) => (
                                                                <div key={service} className="bg-purple-50 px-4 py-2 rounded-2xl text-xs font-bold text-purple-900 border border-purple-100 flex items-center gap-2">
                                                                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                                                                    {service}: <span className="text-purple-600">{vendor.name}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-3 w-full md:w-auto">
                                                <Link 
                                                    to="/booking"
                                                    className="bg-yellow-500 text-purple-900 px-8 py-4 rounded-2xl font-black text-center hover:bg-yellow-400 transition-all shadow-lg"
                                                >
                                                    Book Now
                                                </Link>
                                                <button 
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="flex items-center justify-center gap-2 text-gray-400 font-bold hover:text-red-500 transition-colors py-2"
                                                >
                                                    <Trash2 className="w-4 h-4" /> Remove
                                                </button>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Summary Sidebar */}
                    <div className="lg:w-1/3">
                        <div className="bg-purple-900 p-10 rounded-[4rem] text-white shadow-2xl sticky top-32">
                            <h2 className="text-3xl font-black mb-8">Plan Summary</h2>
                            <div className="space-y-6 mb-10">
                                <div className="flex justify-between font-bold text-xl">
                                    <span className="opacity-60">Total Events</span>
                                    <span>{cartItems.length}</span>
                                </div>
                                <div className="border-t border-white/10 pt-6">
                                    <p className="text-yellow-500 font-black mb-2 uppercase tracking-widest text-sm text-center">Ready to Celebrate?</p>
                                    <p className="text-center opacity-80 text-sm italic">"Let's make these moments unforgettable!"</p>
                                </div>
                            </div>
                            <Link 
                                to="/booking"
                                className="block w-full bg-white text-purple-900 text-center py-6 rounded-[2rem] font-black text-xl hover:bg-yellow-500 transition-all shadow-xl"
                            >
                                Proceed to Booking
                            </Link>
                            <p className="text-center mt-6 text-xs opacity-40">
                                *Pricing depends on customization and selected premium services.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
