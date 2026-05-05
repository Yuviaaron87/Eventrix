import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        const checkAuth = () => {
            setIsAdmin(localStorage.getItem('isAdmin') === 'true');
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('authChange', checkAuth);
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('authChange', checkAuth);
        };
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/#about' },
        { name: 'Services', path: '/services' },
        { name: 'Packages', path: '/packages' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/#contact' },
        { name: 'Cart', path: '/cart' },
    ];

    if (isAdmin) {
        navLinks.push({ name: 'Admin Dashboard', path: '/admin-dashboard' });
    }

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link to="/" className={`text-3xl font-extrabold tracking-tighter ${scrolled ? 'text-purple-800' : 'text-white'}`}>
                    EVENT<span className="text-yellow-500">RIX</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.name} 
                            to={link.path} 
                            className={`font-semibold hover:text-yellow-500 transition-colors ${scrolled ? 'text-gray-800' : 'text-white'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/booking" className="btn-primary">Book Now</Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className={scrolled ? 'text-purple-800' : 'text-white'} /> : <Menu className={scrolled ? 'text-purple-800' : 'text-white'} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white overflow-hidden shadow-xl"
                    >
                        <div className="flex flex-col p-4 space-y-4">
                            {navLinks.map((link) => (
                                <Link 
                                    key={link.name} 
                                    to={link.path} 
                                    className="text-gray-800 font-bold text-lg"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/booking" className="btn-primary text-center" onClick={() => setIsOpen(false)}>Book Now</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
