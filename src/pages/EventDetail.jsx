import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    Heart, PartyPopper, Briefcase, GraduationCap, Users, Music, 
    CheckCircle, ArrowRight, Utensils, Camera, Sparkles, Star, 
    Phone, Mail, Calendar, ShieldCheck, ShoppingCart, ShoppingBag, Trash2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { fetchServices } from '../services/api';

const eventData = {
    // ... (rest of eventData remains the same)
    'wedding-planners': {
        id: 'ev_1',
        title: 'Wedding Planners',
        icon: Heart,
        img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000',
        description: 'Your dream wedding deserves perfection. Our expert planners handle every detail from the first consultation to the final dance.',
        services: [
            { title: 'CATERING SERVICES', icon: Utensils, desc: 'Exquisite multi-cuisine menus customized for your big day.' },
            { title: 'PHOTOGRAPHY & VIDEOGRAPHY', icon: Camera, desc: 'Capturing timeless moments with cinematic excellence.' },
            { title: 'DECORATION SERVICES', icon: Sparkles, desc: 'Thematic floral and lighting designs that set the mood.' },
            { title: 'DJ MUSIC & ENTERTAINMENT', icon: Music, desc: 'Professional sound and lighting to keep the dance floor alive.' },
        ],
        whyChoose: ['End-to-end Management', 'Premium Vendor Network', 'Customized Themes', 'Budget-friendly Luxury'],
    },
    'birthday-events': {
        id: 'ev_2',
        title: 'Birthday Events',
        icon: PartyPopper,
        img: 'https://images.unsplash.com/photo-1530103862676-fa8c9d34a689?auto=format&fit=crop&q=80&w=1000',
        description: 'From first birthdays to golden jubilees, we create joyful celebrations that reflect your personality.',
        services: [
            { title: 'DECORATION SERVICES', icon: Sparkles, desc: 'Fun and creative themes for all age groups.' },
            { title: 'CATERING SERVICES', icon: Utensils, desc: 'Delicious cakes and party snacks your guests will love.' },
            { title: 'DJ MUSIC & ENTERTAINMENT', icon: Music, desc: 'Magic shows, games, and music for endless fun.' },
            { title: 'PHOTOGRAPHY & VIDEOGRAPHY', icon: Camera, desc: 'Capturing the smiles and surprises of your special day.' },
        ],
        whyChoose: ['Creative Concepts', 'Stress-free Planning', 'Personalized Decor', 'Vibrant Atmosphere'],
    },
    'corporate-events': {
        id: 'ev_3',
        title: 'Corporate Events',
        icon: Briefcase,
        img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000',
        description: 'Professional and impactful events for product launches, conferences, or team-building activities.',
        services: [
            { title: 'DECORATION SERVICES', icon: Briefcase, desc: 'Professional AV setup and seating arrangements.' },
            { title: 'CATERING SERVICES', icon: Utensils, desc: 'High-quality dining for employees and executives.' },
            { title: 'WEDDING PLANNERS', icon: Sparkles, desc: 'Subtle and elegant branding for your corporate identity.' },
            { title: 'PHOTOGRAPHY & VIDEOGRAPHY', icon: Camera, desc: 'Documentation of your event for company records.' },
        ],
        whyChoose: ['Timely Execution', 'Professional Staff', 'Flexible Packages', 'High-end Equipment'],
    },
    'college-events': {
        id: 'ev_4',
        title: 'College Events',
        icon: GraduationCap,
        img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1000',
        description: 'Epic fests, cultural nights, and farewells designed for the high-energy college life.',
        services: [
            { title: 'DECORATION SERVICES', icon: Sparkles, desc: 'Massive stage setups with concert-quality lighting.' },
            { title: 'DJ MUSIC & ENTERTAINMENT', icon: Music, desc: 'Booking top artists to make your fest unforgettable.' },
            { title: 'CATERING SERVICES', icon: Utensils, desc: 'Budget-friendly and delicious meal options.' },
            { title: 'PHOTOGRAPHY & VIDEOGRAPHY', icon: Camera, desc: 'Capturing the energy and excitement of the youth.' },
        ],
        whyChoose: ['Youth-Centric Ideas', 'Technical Expertise', 'Vendor Coordination', 'Massive Scale Handling'],
    },
    'private-events': {
        id: 'ev_5',
        title: 'Private Events',
        icon: Users,
        img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1000',
        description: 'Intimate gatherings, housewarmings, or anniversaries—we handle it all with care.',
        services: [
            { title: 'CATERING SERVICES', icon: Utensils, desc: 'Homely yet premium food service for your guests.' },
            { title: 'DECORATION SERVICES', icon: Sparkles, desc: 'Beautiful setups that fit your home or venue.' },
            { title: 'DJ MUSIC & ENTERTAINMENT', icon: Music, desc: 'Soothing music or lively beats as per your preference.' },
            { title: 'WEDDING PLANNERS', icon: Calendar, desc: 'Taking care of all logistics so you can host.' },
        ],
        whyChoose: ['Attention to Detail', 'Privacy Focused', 'Personalized Service', 'Quick Turnaround'],
    },
    'reception-events': {
        id: 'ev_6',
        title: 'Reception Events',
        icon: Music,
        img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1000',
        description: 'A grand conclusion to your wedding festivities with elegance and celebration.',
        services: [
            { title: 'DECORATION SERVICES', icon: Sparkles, desc: 'Special effects and setups for the couple\'s entry.' },
            { title: 'CATERING SERVICES', icon: Utensils, desc: 'Lavish buffet spreads with live counters.' },
            { title: 'WEDDING PLANNERS', icon: Sparkles, desc: 'Stunning backdrops for the reception stage.' },
            { title: 'PHOTOGRAPHY & VIDEOGRAPHY', icon: Camera, desc: 'Beautiful portraits and group photos with guests.' },
        ],
        whyChoose: ['Grand Aesthetics', 'Efficient Crowd Flow', 'Premium Staffing', 'Luxurious Vibes'],
    },

};

const EventDetail = () => {
    const { type } = useParams();
    const navigate = useNavigate();
    const event = eventData[type];
    const { addToCart, removeFromCart, isInCart } = useCart();
    
    const [allServices, setAllServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchServices().then(res => {
            setAllServices(res.data);
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, [type]);

    if (!event) return (
        <div className="pt-40 text-center px-4 min-h-screen">
            <h2 className="text-4xl font-black text-purple-900 mb-4">Event Not Found</h2>
            <Link to="/" className="text-purple-900 font-bold hover:underline">Back to Home</Link>
        </div>
    );

    const Icon = event.icon;

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center overflow-hidden">
                <img src={event.img} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-transparent"></div>
                <div className="container mx-auto px-4 relative z-10 text-white">
                    <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                        <div className="flex items-center gap-3 mb-6">
                            <Icon className="text-yellow-500 w-10 h-10" />
                            <span className="uppercase tracking-widest font-black text-yellow-500">Event Excellence</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">{event.title}</h1>
                        <p className="text-xl opacity-90 mb-10 max-w-2xl">{event.description}</p>
                        
                        <div className="flex flex-wrap gap-4 mb-6">
                            {!isInCart(event.id) ? (
                                <button 
                                    onClick={() => {
                                        addToCart(event);
                                        navigate('/cart');
                                    }}
                                    className="bg-white text-purple-900 px-10 py-5 rounded-full font-black text-xl hover:bg-yellow-500 transition-all flex items-center gap-3 shadow-2xl"
                                >
                                    <ShoppingCart /> Add to Cart
                                </button>
                            ) : (
                                <>
                                    <Link to="/booking" className="bg-yellow-500 text-purple-900 px-10 py-5 rounded-full font-black text-xl hover:bg-yellow-400 transition-all flex items-center gap-3 shadow-2xl">
                                        <ShoppingBag /> Buy Now
                                    </Link>
                                    <button 
                                        onClick={() => removeFromCart(event.id)}
                                        className="bg-red-500 text-white px-10 py-5 rounded-full font-black text-xl hover:bg-red-600 transition-all flex items-center gap-3 shadow-2xl"
                                    >
                                        <Trash2 /> Remove
                                    </button>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-black text-purple-900 mb-8">Customize Your {event.title}</h2>
                    <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto">Select a service to view available vendors and customize your package.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {event.services.map((service, idx) => {
                            const backendService = allServices.find(s => s.serviceName.toLowerCase() === service.title.toLowerCase());
                            const serviceId = backendService?.id;
                            
                            return (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-purple-50 p-10 rounded-[2.5rem] border-2 border-purple-100 hover:border-yellow-500 transition-colors group cursor-pointer"
                                    onClick={() => serviceId && navigate(`/services/${serviceId}?fromEvent=${type}`)}
                                >
                                    <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform">
                                        <service.icon className="text-purple-900 w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-black text-purple-900 mb-4">{service.title}</h3>
                                    <p className="text-gray-600 font-medium mb-6">{service.desc}</p>
                                    <div className="inline-flex items-center gap-2 text-purple-900 font-bold group-hover:text-yellow-600 transition-colors">
                                        View Vendors <ArrowRight className="w-4 h-4" />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section className="py-24 bg-purple-900 text-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="md:w-1/2">
                            <h2 className="text-4xl font-black mb-8">Why Plan Your {event.title} with Eventrix?</h2>
                            <div className="space-y-6">
                                {event.whyChoose.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4">
                                        <div className="bg-yellow-500 p-2 rounded-full">
                                            <CheckCircle className="text-purple-900 w-5 h-5" />
                                        </div>
                                        <span className="text-xl font-bold">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="md:w-1/2 grid grid-cols-2 gap-6">
                            <div className="bg-white/10 p-8 rounded-[2rem] text-center backdrop-blur-sm">
                                <h4 className="text-4xl font-black text-yellow-500 mb-2">500+</h4>
                                <p className="font-bold">Events Done</p>
                            </div>
                            <div className="bg-white/10 p-8 rounded-[2rem] text-center backdrop-blur-sm">
                                <h4 className="text-4xl font-black text-yellow-500 mb-2">100%</h4>
                                <p className="font-bold">Happy Clients</p>
                            </div>
                            <div className="bg-white/10 p-8 rounded-[2rem] text-center backdrop-blur-sm">
                                <h4 className="text-4xl font-black text-yellow-500 mb-2">24/7</h4>
                                <p className="font-bold">Support</p>
                            </div>
                            <div className="bg-white/10 p-8 rounded-[2rem] text-center backdrop-blur-sm">
                                <h4 className="text-4xl font-black text-yellow-500 mb-2">5</h4>
                                <p className="font-bold">Years Exp</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 text-center">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto bg-yellow-500 p-16 rounded-[4rem] shadow-2xl">
                        <h2 className="text-4xl md:text-5xl font-black text-purple-900 mb-8">Ready to Make Your {event.title} Extraordinary?</h2>
                        <p className="text-xl text-purple-900/80 mb-12 font-bold">Contact us today for a free consultation and customized quote.</p>
                        
                        <div className="flex flex-col items-center gap-8">
                            <div className="flex flex-wrap justify-center gap-6">
                                {!isInCart(event.id) ? (
                                    <button 
                                        onClick={() => {
                                            addToCart(event);
                                            navigate('/cart');
                                        }}
                                        className="bg-purple-900 text-white px-12 py-5 rounded-full font-black text-xl hover:bg-purple-800 transition-all shadow-xl flex items-center gap-3"
                                    >
                                        <ShoppingCart /> Add to Cart
                                    </button>
                                ) : (
                                    <div className="flex flex-wrap justify-center gap-6">
                                        <Link to="/booking" className="bg-purple-900 text-white px-12 py-5 rounded-full font-black text-xl hover:bg-purple-800 transition-all shadow-xl flex items-center gap-3">
                                            <ShoppingBag /> Buy Now
                                        </Link>
                                        <button 
                                            onClick={() => removeFromCart(event.id)}
                                            className="bg-red-600 text-white px-12 py-5 rounded-full font-black text-xl hover:bg-red-700 transition-all shadow-xl flex items-center gap-3"
                                        >
                                            <Trash2 /> Remove from Cart
                                        </button>
                                    </div>
                                )}
                            </div>
                            
                            <a href="tel:+919876543210" className="bg-white text-purple-900 px-12 py-5 rounded-full font-black text-xl hover:bg-gray-100 transition-all flex items-center gap-3 shadow-xl">
                                <Phone /> Call Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EventDetail;
