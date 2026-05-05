import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, description, imageUrl, link }) => {
    return (
        <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
        >
            <div className="h-48 overflow-hidden relative group">
                <img 
                    src={imageUrl} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-purple-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    {Icon && <Icon className="text-white w-12 h-12" />}
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-2xl font-bold text-purple-900 mb-2">{title}</h3>
                <p className="text-gray-600 mb-4">{description}</p>
                <Link to={link || "/services"} className="text-purple-800 font-bold hover:text-yellow-600 transition-colors">
                    Learn More &rarr;
                </Link>
            </div>
        </motion.div>
    );
};

export default ServiceCard;
