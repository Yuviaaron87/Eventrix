import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Sparkles, Heart, PartyPopper, Briefcase, GraduationCap, Music, Utensils, Camera } from 'lucide-react';
import { fetchServices } from '../services/api';
import { Link } from 'react-router-dom';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi there! I'm Eventrix AI. How can I help you plan your perfect event today?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [services, setServices] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        fetchServices().then(res => setServices(res.data)).catch(err => console.error(err));
    }, []);

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const events = [
        { title: 'Wedding Planners', slug: 'wedding-planners', icon: Heart },
        { title: 'Birthday Events', slug: 'birthday-events', icon: PartyPopper },
        { title: 'Corporate Events', slug: 'corporate-events', icon: Briefcase },
        { title: 'College Events', slug: 'college-events', icon: GraduationCap },
        { title: 'Private Events', slug: 'private-events', icon: User },
        { title: 'Reception Events', slug: 'reception-events', icon: Music },
    ];

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            generateResponse(input);
            setIsTyping(false);
        }, 1000);
    };

    const generateResponse = (text) => {
        const lowerText = text.toLowerCase();
        let response = "";
        let suggestions = [];

        // Check services first
        const matchedService = services.find(s => 
            lowerText.includes(s.serviceName.toLowerCase()) || 
            (s.description && lowerText.includes(s.description.toLowerCase().split(' ')[0]))
        );

        if (matchedService) {
            response = `Our ${matchedService.serviceName} is highly rated (${matchedService.rating}/5)! ${matchedService.description.substring(0, 100)}...`;
            suggestions = [
                { type: 'link', label: `View ${matchedService.serviceName}`, path: `/services/${matchedService.id}` },
                { type: 'link', label: 'Book Now', path: '/booking' }
            ];
        } else if (lowerText.includes('wedding') || lowerText.includes('marriage')) {
            response = "We excel at Wedding Planning! From decor to catering, we handle everything for your big day.";
            suggestions = [
                { type: 'link', label: 'View Wedding Details', path: '/events/wedding-planners' },
                { type: 'link', label: 'Book Now', path: '/booking' }
            ];
        } else if (lowerText.includes('birthday')) {
            response = "Birthdays are special! We create magical themes for all ages.";
            suggestions = [
                { type: 'link', label: 'View Birthday Details', path: '/events/birthday-events' },
                { type: 'link', label: 'Book Now', path: '/booking' }
            ];
        } else if (lowerText.includes('service') || lowerText.includes('what do you do')) {
            response = "We provide premium event services including Decoration, DJ Music, Catering, and Photography.";
            suggestions = [
                { type: 'link', label: 'Explore Services', path: '/services' }
            ];
        } else if (lowerText.includes('price') || lowerText.includes('cost')) {
            response = "Our packages are very competitive! You can find detailed pricing in our Services or Packages section.";
            suggestions = [
                { type: 'link', label: 'View Packages', path: '/packages' },
                { type: 'link', label: 'See Service Prices', path: '/services' }
            ];
        } else if (lowerText.includes('contact') || lowerText.includes('call') || lowerText.includes('email')) {
            response = "You can reach us at info@eventrix.com or call us at +1 234 567 890.";
            suggestions = [
                { type: 'link', label: 'Go to Contact Section', path: '/#contact' }
            ];
        } else if (lowerText.includes('hi') || lowerText.includes('hello') || lowerText.includes('hey')) {
            response = "Hello! I'm here to help you plan your event. What are you looking for today? Weddings, Birthdays, or specific services like Catering?";
            suggestions = [
                { type: 'link', label: 'See All Services', path: '/services' }
            ];
        } else {
            response = "I'm not sure I understand. I can help you with Weddings, Birthdays, Corporate events, or our various services like Catering and Photography.";
            suggestions = [
                { type: 'link', label: 'See All Services', path: '/services' },
                { type: 'link', label: 'Book an Event', path: '/booking' }
            ];
        }

        const botMessage = { 
            id: Date.now() + 1, 
            text: response, 
            sender: 'bot',
            suggestions: suggestions
        };
        setMessages(prev => [...prev, botMessage]);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="bg-white rounded-3xl shadow-2xl w-80 md:w-96 overflow-hidden flex flex-col mb-4 border border-purple-100"
                        style={{ height: '500px' }}
                    >
                        {/* Header */}
                        <div className="bg-purple-900 p-4 flex items-center justify-between text-white">
                            <div className="flex items-center gap-3">
                                <div className="bg-yellow-500 p-2 rounded-xl">
                                    <Bot className="text-purple-900 w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-tight">Eventrix AI</h3>
                                    <span className="text-xs text-yellow-400 font-bold flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span> Online
                                    </span>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsOpen(false)}
                                className="hover:bg-white/10 p-2 rounded-full transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] flex items-start gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div className={`p-2 rounded-xl shrink-0 ${msg.sender === 'user' ? 'bg-purple-100' : 'bg-yellow-100'}`}>
                                            {msg.sender === 'user' ? <User className="w-4 h-4 text-purple-900" /> : <Bot className="w-4 h-4 text-yellow-600" />}
                                        </div>
                                        <div>
                                            <div className={`p-3 rounded-2xl text-sm font-medium ${
                                                msg.sender === 'user' 
                                                ? 'bg-purple-900 text-white rounded-tr-none shadow-md' 
                                                : 'bg-white text-gray-800 rounded-tl-none shadow-sm border border-gray-100'
                                            }`}>
                                                {msg.text}
                                            </div>
                                            {msg.suggestions && msg.suggestions.length > 0 && (
                                                <div className="mt-2 flex flex-wrap gap-2">
                                                    {msg.suggestions.map((sug, idx) => (
                                                        <Link 
                                                            key={idx} 
                                                            to={sug.path}
                                                            onClick={() => setIsOpen(false)}
                                                            className="text-xs font-bold px-3 py-1.5 bg-white border border-purple-200 text-purple-900 rounded-full hover:bg-purple-900 hover:text-white transition-colors"
                                                        >
                                                            {sug.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Suggestions */}
                        <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
                            {['Weddings', 'Birthdays', 'Services', 'Pricing'].map((item) => (
                                <button 
                                    key={item}
                                    onClick={() => {
                                        setInput(item);
                                        // Trigger send immediately
                                        const userMessage = { id: Date.now(), text: item, sender: 'user' };
                                        setMessages(prev => [...prev, userMessage]);
                                        setInput('');
                                        setIsTyping(true);
                                        setTimeout(() => { generateResponse(item); setIsTyping(false); }, 1000);
                                    }}
                                    className="whitespace-nowrap px-3 py-1 bg-purple-50 text-purple-900 rounded-full text-xs font-bold border border-purple-100 hover:bg-purple-100"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white border-t border-gray-100">
                            <div className="flex items-center gap-2 bg-gray-100 rounded-2xl p-2 focus-within:ring-2 ring-purple-500/20 transition-all">
                                <input 
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your message..."
                                    className="flex-grow bg-transparent outline-none px-2 text-sm text-gray-800"
                                />
                                <button 
                                    onClick={handleSend}
                                    className="bg-purple-900 text-white p-2 rounded-xl hover:bg-purple-800 transition-colors"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`p-4 rounded-full shadow-2xl flex items-center justify-center transition-colors ${
                    isOpen ? 'bg-red-500 text-white' : 'bg-purple-900 text-white'
                }`}
            >
                {isOpen ? <X className="w-8 h-8" /> : <MessageSquare className="w-8 h-8" />}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-yellow-500"></span>
                    </span>
                )}
            </motion.button>
        </div>
    );
};

export default Chatbot;
