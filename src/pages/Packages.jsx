import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Users, Clock, Star, Shield, Car, Utensils, Camera, Music, Lightbulb, Sparkles, Zap, ChevronRight, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Packages = () => {
    const packages = [
        {
            name: "BASIC / NORMAL",
            tag: "Small weddings & budget-friendly",
            color: "green",
            price: "Economy",
            icon: Zap,
            guests: "Up to 150",
            duration: "4–5 hours",
            included: [
                { text: "Catering – Standard menu (Veg/Limited)", icon: Utensils },
                { text: "Decoration – Simple stage & hall", icon: Sparkles },
                { text: "Photography – Traditional style", icon: Camera },
                { text: "DJ / Music – Basic sound system", icon: Music },
                { text: "Lighting – Basic decorative", icon: Lightbulb },
                { text: "Stage Setup – Simple wedding stage", icon: Zap }
            ],
            notIncluded: ["Security", "Transport"],
            buttonText: "Choose Basic Package"
        },
        {
            name: "PREMIUM ⭐",
            tag: "Most Popular - Medium to Large",
            color: "blue",
            price: "Professional",
            icon: Star,
            guests: "Up to 300",
            duration: "6–8 hours",
            popular: true,
            included: [
                { text: "Catering – Multi-menu & welcome drinks", icon: Utensils },
                { text: "Decoration – Theme-based styling", icon: Sparkles },
                { text: "Photography – Photo + Video team", icon: Camera },
                { text: "DJ / Music – Professional DJ system", icon: Music },
                { text: "Lighting – Advanced stage & decor", icon: Lightbulb },
                { text: "Stage Setup – Premium design", icon: Zap },
                { text: "Security – Event security staff", icon: Shield }
            ],
            notIncluded: ["Transport"],
            buttonText: "Choose Premium Package"
        },
        {
            name: "ELITE / LUXURY",
            tag: "Grand & Luxury Weddings",
            color: "purple",
            price: "Grand",
            icon: Sparkles,
            guests: "500+",
            duration: "Full Day",
            included: [
                { text: "Catering – Multi-cuisine & live counters", icon: Utensils },
                { text: "Decoration – Luxury customized themes", icon: Sparkles },
                { text: "Photography – Cinematic + Candid + Drone", icon: Camera },
                { text: "DJ / Music – Celebrity DJ & sound FX", icon: Music },
                { text: "Lighting – Intelligent LED walls", icon: Lightbulb },
                { text: "Stage Setup – Grand designer stage", icon: Zap },
                { text: "Security – Full security management", icon: Shield },
                { text: "Transport – Guest & VIP arrangements", icon: Car }
            ],
            notIncluded: [],
            buttonText: "Choose Elite Package"
        }
    ];

    const getColorClass = (color) => {
        const classes = {
            green: "border-green-500 text-green-600 bg-green-50",
            blue: "border-blue-500 text-blue-600 bg-blue-50",
            purple: "border-purple-600 text-purple-700 bg-purple-50"
        };
        return classes[color];
    };

    const getBtnClass = (color) => {
        const classes = {
            green: "bg-green-600 hover:bg-green-700 shadow-green-200",
            blue: "bg-blue-600 hover:bg-blue-700 shadow-blue-200",
            purple: "bg-purple-800 hover:bg-purple-900 shadow-purple-200"
        };
        return classes[color];
    };

    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            {/* Header */}
            <section className="bg-purple-900 py-20 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-5xl md:text-6xl font-black mb-4">Choose Your <span className="text-yellow-500">Perfect</span> Package</h1>
                    <p className="text-xl opacity-70 max-w-2xl mx-auto">From intimate gatherings to grand celebrations, we have a tailored plan for your dream event.</p>
                </div>
            </section>

            {/* Packages Grid */}
            <section className="py-24">
                <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {packages.map((pkg, idx) => {
                        const Icon = pkg.icon;
                        return (
                            <motion.div 
                                key={pkg.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`relative bg-white rounded-[3rem] p-10 shadow-xl border-t-8 ${pkg.popular ? 'border-blue-500 scale-105 z-10' : 'border-gray-200'}`}
                            >
                                {pkg.popular && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest">
                                        Most Popular
                                    </div>
                                )}
                                
                                <div className="text-center mb-10">
                                    <div className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center mb-6 ${getColorClass(pkg.color)}`}>
                                        <Icon className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-3xl font-black text-gray-900 mb-2">{pkg.name}</h3>
                                    <p className="text-gray-500 font-bold mb-6 italic">{pkg.tag}</p>
                                    
                                    <div className="flex justify-center items-center gap-6 py-4 border-y border-gray-100 mb-8">
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Users className="w-5 h-5" /> <span className="font-bold text-sm">{pkg.guests}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Clock className="w-5 h-5" /> <span className="font-bold text-sm">{pkg.duration}</span>
                                        </div>
                                    </div>
                                </div>

                                <ul className="space-y-4 mb-10">
                                    {pkg.included.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 group">
                                            <div className="bg-green-100 p-1 rounded-full mt-1">
                                                <Check className="w-4 h-4 text-green-600" />
                                            </div>
                                            <span className="text-gray-700 font-medium group-hover:text-purple-800 transition-colors">{item.text}</span>
                                        </li>
                                    ))}
                                    {pkg.notIncluded.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 opacity-40">
                                            <div className="bg-red-100 p-1 rounded-full mt-1">
                                                <X className="w-4 h-4 text-red-600" />
                                            </div>
                                            <span className="text-gray-500 font-medium line-through">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link to="/booking" className={`w-full py-5 rounded-2xl text-white font-black text-lg flex items-center justify-center gap-3 transition-all shadow-lg ${getBtnClass(pkg.color)}`}>
                                    {pkg.buttonText} <ChevronRight className="w-5 h-5" />
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Custom Package Section */}
            <section className="py-24 bg-purple-50">
                <div className="container mx-auto px-4">
                    <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border-4 border-yellow-500/20">
                        <div className="md:w-1/2 bg-purple-900 text-white p-16 flex flex-col justify-center">
                            <h2 className="text-5xl font-black mb-6">🛠️ BUILD YOUR OWN <br /><span className="text-yellow-500 underline">CUSTOM PACKAGE</span></h2>
                            <p className="text-xl opacity-80 mb-10">Best for couples who want full control. Select only what you need and get a personalized quotation instantly.</p>
                            
                            <div className="grid grid-cols-2 gap-6">
                                {["Catering", "Decoration", "Photography", "DJ & Music", "Lighting", "Security", "Transport"].map(item => (
                                    <div key={item} className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-white/20">
                                        <div className="bg-yellow-500 rounded p-1"><Check className="text-purple-900 w-4 h-4" /></div>
                                        <span className="font-bold text-sm uppercase">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="md:w-1/2 p-16 bg-white">
                            <h3 className="text-2xl font-black text-purple-900 mb-8">Get Your Custom Quotation</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <input type="text" placeholder="Guest Count" className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-purple-800 outline-none transition-all font-bold" />
                                    <input type="text" placeholder="Budget Range" className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-purple-800 outline-none transition-all font-bold" />
                                </div>
                                <select className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-purple-800 outline-none transition-all font-bold text-gray-500">
                                    <option>Select Menu Type</option>
                                    <option>Classic Buffet</option>
                                    <option>Premium Multi-Cuisine</option>
                                    <option>Live Counters & Luxury</option>
                                </select>
                                <textarea placeholder="Special Requirements (Event Duration, Venue, etc.)" className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-purple-800 outline-none transition-all font-bold h-32 resize-none"></textarea>
                                <button className="w-full bg-yellow-500 text-purple-900 py-6 rounded-2xl font-black text-xl flex items-center justify-center gap-4 hover:bg-yellow-400 transition-all shadow-xl">
                                    <Send className="w-6 h-6" /> Get Custom Quotation
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Packages;
