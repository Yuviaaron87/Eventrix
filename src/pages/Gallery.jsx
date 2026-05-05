import React, { useEffect, useState } from 'react';
import { fetchGallery } from '../services/api';
import { motion } from 'framer-motion';

const Gallery = () => {
    const [images, setImages] = useState([]);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const category = filter === 'All' ? null : filter;
        fetchGallery(category).then(res => setImages(res.data)).catch(err => console.error(err));
    }, [filter]);

    const categories = ['All', 'Wedding', 'Corporate', 'Stage Decoration', 'DJ & Music'];

    return (
        <div className="pt-24 pb-16 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-purple-900 mb-4">Our Event Gallery</h2>
                    <div className="flex flex-wrap justify-center gap-4 mt-8">
                        {categories.map((cat) => (
                            <button 
                                key={cat} 
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full font-bold transition-all ${filter === cat ? 'bg-purple-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((img) => (
                        <motion.div 
                            layout
                            key={img.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            className="relative group rounded-3xl overflow-hidden shadow-lg h-72"
                        >
                            <img src={img.imageUrl} alt={img.category} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white text-xl font-bold">{img.category}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
