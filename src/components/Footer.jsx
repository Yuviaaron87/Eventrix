import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-950 text-white pt-20 pb-10">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div>
                    <h3 className="text-3xl font-extrabold mb-6">EVENT<span className="text-yellow-500">RIX</span></h3>
                    <p className="text-gray-400 leading-relaxed mb-6">
                        We turn your events into extraordinary experiences. Premium event planning for those who value elegance and creativity.
                    </p>
                    <div className="flex gap-4">
                        <Facebook className="hover:text-yellow-500 cursor-pointer transition-colors" />
                        <Instagram className="hover:text-yellow-500 cursor-pointer transition-colors" />
                        <Twitter className="hover:text-yellow-500 cursor-pointer transition-colors" />
                    </div>
                </div>

                <div>
                    <h4 className="text-xl font-bold mb-6 text-yellow-500">Quick Links</h4>
                    <ul className="space-y-4 text-gray-400">
                        <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                        <li><Link to="/#about" className="hover:text-white transition-colors">About Us</Link></li>
                        <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                        <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
                        <li><Link to="/#contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-xl font-bold mb-6 text-yellow-500">Our Services</h4>
                    <ul className="space-y-4 text-gray-400">
                        <li>Wedding Planning</li>
                        <li>Corporate Events</li>
                        <li>Birthday Parties</li>
                        <li>DJ & Music</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-xl font-bold mb-6 text-yellow-500">Contact Us</h4>
                    <ul className="space-y-4 text-gray-400">
                        <li className="flex items-center gap-3"><MapPin className="text-yellow-500 w-5 h-5" /> 123 Event St, Celebration City</li>
                        <li className="flex items-center gap-3"><Phone className="text-yellow-500 w-5 h-5" /> +1 234 567 890</li>
                        <li className="flex items-center gap-3"><Mail className="text-yellow-500 w-5 h-5" /> info@eventrix.com</li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-4 border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
                <p>&copy; 2026 Eventrix Management. All Rights Reserved.</p>
                <Link to="/admin-login" className="text-xs opacity-30 hover:opacity-100 transition-opacity">Admin Access</Link>
            </div>
        </footer>
    );
};

export default Footer;
