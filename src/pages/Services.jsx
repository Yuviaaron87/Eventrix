import React, { useEffect, useState } from 'react';
import { fetchServices } from '../services/api';
import { motion } from 'framer-motion';
import { Star, CheckCircle, ArrowRight, Quote, Info, ShieldCheck, Heart, PartyPopper, Sparkles, Music, Utensils, Camera } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Services = () => {
    const [services, setServices] = useState([]);
    const { hash } = useLocation();

    useEffect(() => {
        fetchServices().then(res => {
            setServices(res.data);
            // Small delay to ensure the DOM is rendered before scrolling
            if (hash) {
                setTimeout(() => {
                    const id = hash.replace('#', '');
                    const element = document.getElementById(id);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 100);
            }
        }).catch(err => console.error(err));
    }, [hash]);

    const serviceIcons = {
        'WEDDING PLANNERS': Heart,
        'BIRTHDAY EVENTS': PartyPopper,
        'DECORATION SERVICES': Sparkles,
        'DJ MUSIC & ENTERTAINMENT': Music,
        'CATERING SERVICES': Utensils,
        'PHOTOGRAPHY & VIDEOGRAPHY': Camera,
    };

    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            {/* Header */}
            <section className="bg-purple-900 py-24 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-5xl md:text-7xl font-black mb-6">Our <span className="text-yellow-500 uppercase tracking-widest">Elite</span> Services</h1>
                    <p className="text-xl opacity-80 max-w-3xl mx-auto font-light">Experience unmatched creativity and perfection in every celebration we manage.</p>
                </div>
            </section>

            {/* Detailed Services Section */}
            <section className="py-24">
                <div className="container mx-auto px-4 space-y-32">
                    {services.map((service, index) => {
                        const Icon = serviceIcons[service.serviceName] || Sparkles;
                        return (
                            <motion.div 
                                key={service.id}
                                id={service.serviceName.toLowerCase().replace(/\s+/g, '-')}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="bg-white rounded-[4rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100"
                            >
                                {/* Left Side: Image & Stats */}
                                <div className="lg:w-2/5 relative h-[400px] lg:h-auto">
                                    <img 
                                        src={service.imageUrl} 
                                        alt={service.serviceName} 
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-xl flex items-center gap-2">
                                        <Star className="text-yellow-500 fill-yellow-500 w-5 h-5" />
                                        <span className="font-black text-purple-900 text-lg">{service.rating}</span>
                                        <span className="text-gray-500 text-sm font-bold border-l pl-2">({service.reviewCount} Reviews)</span>
                                    </div>
                                    <div className="absolute bottom-6 left-6 right-6 bg-purple-900/80 backdrop-blur-md p-6 rounded-3xl text-white">
                                        <Quote className="w-8 h-8 text-yellow-500 mb-2 opacity-50" />
                                        <p className="italic font-medium text-sm leading-relaxed">{service.exampleReview}</p>
                                    </div>
                                </div>

                                {/* Right Side: Content */}
                                <div className="lg:w-3/5 p-10 lg:p-16 flex flex-col justify-center">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="bg-purple-100 p-4 rounded-2xl text-purple-800">
                                            <Icon className="w-8 h-8" />
                                        </div>
                                        <h2 className="text-3xl md:text-4xl font-black text-purple-900 tracking-tight">{service.serviceName}</h2>
                                    </div>

                                    <p className="text-xl text-gray-500 mb-6 leading-relaxed font-medium">
                                        {service.description}
                                    </p>

                                    {service.fullDetails && (
                                        <div className="mb-10 p-6 bg-purple-50 rounded-3xl border-l-4 border-purple-900">
                                            <h3 className="text-lg font-black text-purple-900 mb-3">Complete Details</h3>
                                            <p className="text-gray-700 leading-relaxed italic">{service.fullDetails}</p>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        {/* Included Services */}
                                        <div>
                                            <h3 className="text-lg font-black text-purple-900 mb-6 flex items-center gap-2 border-b-2 border-yellow-500/30 pb-2 w-fit">
                                                <Info className="w-5 h-5" /> Services Included
                                            </h3>
                                            <ul className="space-y-4">
                                                {service.includedServices?.split(',').map(item => (
                                                    <li key={item} className="flex items-center gap-3 text-gray-700 font-bold">
                                                        <div className="bg-green-100 p-1 rounded-full"><CheckCircle className="text-green-600 w-4 h-4" /></div>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Why Choose Us */}
                                        <div>
                                            <h3 className="text-lg font-black text-purple-900 mb-6 flex items-center gap-2 border-b-2 border-yellow-500/30 pb-2 w-fit">
                                                <ShieldCheck className="w-5 h-5" /> Why Choose Our {service.serviceName.split(' ')[0]}
                                            </h3>
                                            <ul className="space-y-4">
                                                {service.whyChoose?.split(',').map(item => (
                                                    <li key={item} className="flex items-center gap-3 text-purple-800 font-extrabold italic">
                                                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="mt-12 flex flex-col sm:flex-row items-center gap-8">
                                        {service.price && (
                                            <div className="flex flex-col">
                                                <span className="text-gray-400 line-through text-lg font-bold">₹{service.price.toLocaleString()}</span>
                                                <span className="text-3xl font-black text-purple-900">₹{service.offerPrice.toLocaleString()} <span className="text-sm text-green-600 font-bold">({Math.round((1 - service.offerPrice/service.price) * 100)}% OFF)</span></span>
                                            </div>
                                        )}
                                        <Link to="/booking" className="btn-primary py-5 px-12 text-lg flex items-center justify-center gap-3 group">
                                            Book This Service <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
};

export default Services;
