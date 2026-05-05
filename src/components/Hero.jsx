import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Parallax Background */}
            <div 
                className="absolute inset-0 z-0 parallax"
                style={{ 
                    backgroundImage: 'url("https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1920")',
                }}
            >
                <div className="absolute inset-0 gradient-overlay"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center text-white">
                <motion.h1 
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-extrabold mb-6"
                >
                    Create Unforgettable Moments <br />
                    <span className="text-yellow-500 font-serif italic">with Eventrix</span>
                </motion.h1>

                <motion.p 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-gray-200"
                >
                    We plan weddings, corporate events, college functions and private celebrations with creativity and perfection.
                </motion.p>

                <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <Link to="/services" className="btn-primary text-xl px-10">
                        Explore Services
                    </Link>
                    <Link to="/booking" className="btn-secondary text-xl px-10 border-white text-white hover:bg-white hover:text-purple-900">
                        Book Your Event
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
