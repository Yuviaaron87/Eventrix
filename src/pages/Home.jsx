import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { fetchServices, submitContact } from '../services/api';
import { Heart, Briefcase, GraduationCap, PartyPopper, Music, Camera, Utensils, Sparkles, Star, CheckCircle, Mail, Phone, MapPin, Send, User, MessageSquare, Users, ShoppingCart, ShoppingBag, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Home = () => {
    const navigate = useNavigate();
    const { addToCart, removeFromCart, isInCart } = useCart();
    const [services, setServices] = useState([]);
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });

    useEffect(() => {
        fetchServices().then(res => {
            const filteredServices = res.data.filter(service => 
                service.serviceName !== 'Wedding Planners' && 
                service.serviceName !== 'Birthday Events'
            );
            setServices(filteredServices);
        }).catch(err => console.error(err));
    }, []);

    const serviceIcons = {
        'Wedding Planners': Heart,
        'Birthday Events': PartyPopper,
        'Decoration Services': Sparkles,
        'DJ Music & Entertainment': Music,
        'Catering Services': Utensils,
        'Photography & Videography': Camera,
    };

    const handleContactChange = (e) => {
        setContactForm({ ...contactForm, [e.target.name]: e.target.value });
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        try {
            await submitContact(contactForm);
            setStatus({ type: 'success', message: 'Message sent successfully! We will get back to you soon.' });
            setContactForm({ name: '', email: '', phone: '', message: '' });
        } catch (err) {
            setStatus({ type: 'error', message: 'Failed to send message. Please try again later.' });
        }
    };

    return (
        <div>
            <Hero />

            {/* About Section */}
            <section id="about" className="py-24 bg-gray-50">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000" 
                            alt="About Eventrix" 
                            className="rounded-3xl shadow-2xl"
                        />
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2"
                    >
                        <h2 className="text-4xl font-extrabold text-purple-900 mb-6">About Eventrix</h2>
                        <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                            Eventrix is a premium event management company dedicated to creating unforgettable experiences. 
                            From intimate gatherings to grand celebrations, we bring your vision to life with elegance and precision.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            {['Professional Planners', 'Creative Themes', 'Affordable Packages', 'End-to-end Management'].map((item) => (
                                <div key={item} className="flex items-center gap-2">
                                    <CheckCircle className="text-yellow-500 w-5 h-5" />
                                    <span className="font-bold text-gray-800">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    </div>
                    </section>

                    {/* Why Eventrix Section */}
                    <section className="py-24 bg-white">
                    <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-purple-900 mb-4">Why Eventrix?</h2>
                        <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
                        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
                            Planning an event shouldn't be a burden on one person. We bring everything you need under one roof.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="bg-purple-50 p-10 rounded-3xl border-2 border-purple-100 shadow-xl"
                        >
                            <h3 className="text-2xl font-bold text-purple-900 mb-6 flex items-center gap-3">
                                <User className="text-yellow-500 w-8 h-8" />
                                The Traditional Way
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    'One person manages multiple vendors',
                                    'Stressful coordination of Decoration & DJ',
                                    'Finding reliable Catering & Photography',
                                    'Risk of miscommunication and delays',
                                    'Exhausting follow-ups with each vendor'
                                ].map((item, index) => (
                                    <li key={index} className="flex items-center gap-3 text-gray-500">
                                        <span className="w-2 h-2 bg-red-400 rounded-full"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="bg-purple-900 p-10 rounded-3xl shadow-2xl text-white relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Star className="w-24 h-24" />
                            </div>
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Sparkles className="text-yellow-500 w-8 h-8" />
                                The Eventrix Way
                            </h3>
                            <p className="mb-8 text-purple-100 text-lg">
                                When you book an order or event with us, we take over everything. It's our special "All-in-One" promise.
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { icon: Sparkles, label: 'Decoration' },
                                    { icon: Music, label: 'DJ Music' },
                                    { icon: Utensils, label: 'Catering' },
                                    { icon: Camera, label: 'Photography' }
                                ].map((service, index) => (
                                    <div key={index} className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                                        <service.icon className="text-yellow-500 w-6 h-6" />
                                        <span className="font-bold">{service.label}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-3">
                                <CheckCircle className="text-green-400 w-6 h-6" />
                                <p className="font-bold text-yellow-400">One Booking, Complete Peace of Mind</p>
                            </div>
                        </motion.div>
                    </div>
                    </div>
                    </section>

            {/* Events Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <div className="mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-purple-900 mb-4">Events Sections</h2>
                        <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
                        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
                            We specialize in a wide range of events, bringing our expertise to every occasion.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { id: 'ev_1', title: 'Wedding Planners', slug: 'wedding-planners', icon: Heart, img: '/images/FW-_-SA-1621-scaled.jpg' },
                            { id: 'ev_2', title: 'Birthday Events', slug: 'birthday-events', icon: PartyPopper, img: '/images/-5.jpg' },
                            { id: 'ev_3', title: 'Corporate Events', slug: 'corporate-events', icon: Briefcase, img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000' },
                            { id: 'ev_4', title: 'College Events', slug: 'college-events', icon: GraduationCap, img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1000' },
                            { id: 'ev_5', title: 'Private Events', slug: 'private-events', icon: Users, img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1000' },
                            { id: 'ev_6', title: 'Reception Events', slug: 'reception-events', icon: Music, img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1000' },
                        ].map((event, index) => (
                            <Link to={`/events/${event.slug}`} key={index}>
                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ scale: 1.03 }}
                                    className="relative group overflow-hidden rounded-3xl shadow-xl h-96 cursor-pointer flex flex-col"
                                >
                                    <div className="absolute inset-0">
                                        <img 
                                            src={event.img} 
                                            alt={event.title} 
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-t ${
                                            event.slug === 'birthday-events' ? 'from-purple-900 via-yellow-500/20' : 
                                            event.slug === 'wedding-planners' ? 'from-purple-900 via-pink-500/20' :
                                            'from-purple-900 via-purple-900/40'
                                        } to-transparent opacity-80 group-hover:opacity-90 transition-opacity`}></div>
                                    </div>

                                    <div className="relative flex-grow flex flex-col items-center justify-center p-6 text-white text-center">
                                        <div className="bg-yellow-500 p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                                            <event.icon className="w-8 h-8 text-purple-900" />
                                        </div>
                                        <h3 className="text-2xl font-black">{event.title}</h3>
                                        <div className="w-12 h-1 bg-yellow-500 mt-3 group-hover:w-24 transition-all duration-300"></div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

                    {/* Services Section */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-purple-900 mb-4">Our Premium Services</h2>
                        <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <ServiceCard 
                                key={service.id}
                                title={service.serviceName}
                                description={service.description}
                                imageUrl={service.imageUrl}
                                icon={serviceIcons[service.serviceName] || Sparkles}
                                link={`/services/${service.id}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
                        <div className="md:w-1/2 bg-purple-900 text-white p-12 flex flex-col justify-center">
                            <h2 className="text-4xl font-extrabold mb-8">Get In Touch</h2>
                            <p className="text-lg opacity-80 mb-12">
                                Have questions about our services or want to discuss your upcoming event? 
                                Reach out to us and our team will be happy to assist you.
                            </p>
                            
                            <div className="space-y-8">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                                        <Phone className="text-yellow-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm opacity-60">Call Us</p>
                                        <p className="text-xl font-bold">+1 234 567 890</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                                        <Mail className="text-yellow-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm opacity-60">Email Us</p>
                                        <p className="text-xl font-bold">info@eventrix.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                                        <MapPin className="text-yellow-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm opacity-60">Visit Us</p>
                                        <p className="text-xl font-bold">123 Event St, Celebration City</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="md:w-1/2 p-12">
                            {status.message && (
                                <motion.div 
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`p-4 rounded-xl mb-8 font-bold ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                                >
                                    {status.message}
                                </motion.div>
                            )}
                            <form onSubmit={handleContactSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Full Name</label>
                                    <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors py-2">
                                        <User className="text-gray-400 mr-3" />
                                        <input 
                                            type="text" 
                                            name="name" 
                                            value={contactForm.name} 
                                            onChange={handleContactChange} 
                                            required 
                                            className="w-full outline-none text-gray-800" 
                                            placeholder="Your Name" 
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Email Address</label>
                                    <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors py-2">
                                        <Mail className="text-gray-400 mr-3" />
                                        <input 
                                            type="email" 
                                            name="email" 
                                            value={contactForm.email} 
                                            onChange={handleContactChange} 
                                            required 
                                            className="w-full outline-none text-gray-800" 
                                            placeholder="your@email.com" 
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Phone Number</label>
                                    <div className="flex items-center border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors py-2">
                                        <Phone className="text-gray-400 mr-3" />
                                        <input 
                                            type="text" 
                                            name="phone" 
                                            value={contactForm.phone} 
                                            onChange={handleContactChange} 
                                            required 
                                            className="w-full outline-none text-gray-800" 
                                            placeholder="+1 234 567 890" 
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Message</label>
                                    <div className="flex items-start border-b-2 border-gray-200 focus-within:border-purple-800 transition-colors py-2">
                                        <MessageSquare className="text-gray-400 mr-3 mt-1" />
                                        <textarea 
                                            name="message" 
                                            value={contactForm.message} 
                                            onChange={handleContactChange} 
                                            required 
                                            rows="4"
                                            className="w-full outline-none text-gray-800 resize-none" 
                                            placeholder="How can we help you?"
                                        ></textarea>
                                    </div>
                                </div>
                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit" 
                                    className="w-full bg-purple-900 text-white font-black py-4 rounded-xl shadow-lg hover:bg-purple-800 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Send className="w-5 h-5" /> Send Message
                                </motion.button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-purple-900 text-white relative overflow-hidden">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">Plan Your Dream Event with Eventrix</h2>
                    <Link to="/booking">
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-yellow-500 text-purple-900 text-2xl font-black px-12 py-5 rounded-full shadow-2xl hover:bg-yellow-400 transition-colors"
                        >
                            Book Now
                        </motion.button>
                    </Link>
                </div>
                <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
                    <Star className="w-96 h-96 text-white" />
                </div>
            </section>
        </div>
    );
};

export default Home;
