import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Lock, Send, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react';

const AdminLogin = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        // Simulating a small delay for premium feel
        setTimeout(() => {
            if (credentials.username === 'Admin' && credentials.password === 'admin@123') {
                localStorage.setItem('isAdmin', 'true');
                window.dispatchEvent(new Event('authChange'));
                navigate('/admin-dashboard');
            } else {
                setError('Invalid credentials. Please try again.');
                setIsLoading(false);
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-slate-950 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <motion.div 
                    animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.3, 0.2, 0.3]
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-purple-900/30 blur-[120px]"
                />
                <motion.div 
                    animate={{ 
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0],
                        opacity: [0.2, 0.3, 0.2]
                    }}
                    transition={{ duration: 25, repeat: Infinity }}
                    className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-yellow-500/10 blur-[120px]"
                />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-md w-full relative z-10"
            >
                {/* Logo Area */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.3 }}
                        className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 to-purple-900 shadow-2xl mb-6 border border-white/10"
                    >
                        <ShieldCheck className="w-10 h-10 text-yellow-500" />
                    </motion.div>
                    <h2 className="text-5xl font-black text-white tracking-tighter mb-2">
                        EVENT<span className="text-yellow-500 underline decoration-purple-500 decoration-4 underline-offset-8">RIX</span>
                    </h2>
                    <p className="text-purple-200/60 font-medium tracking-widest uppercase text-xs mt-4">Administrative Portal</p>
                </div>

                {/* Login Card */}
                <div className="bg-white/5 backdrop-blur-2xl p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-[2.6rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                    
                    <div className="relative">
                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl flex items-center gap-3 mb-8 text-sm font-bold"
                            >
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                {error}
                            </motion.div>
                        )}

                        <form className="space-y-8" onSubmit={handleLogin}>
                            <div className="space-y-2">
                                <label className="block text-purple-100/70 text-sm font-bold ml-1">Admin Username</label>
                                <div className="group relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 group-focus-within:text-yellow-500 transition-colors">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <input 
                                        type="text" 
                                        name="username" 
                                        value={credentials.username} 
                                        onChange={handleChange} 
                                        required 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:ring-2 ring-purple-500/50 transition-all placeholder:text-white/20 font-medium" 
                                        placeholder="Admin" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-purple-100/70 text-sm font-bold ml-1">Secret Password</label>
                                <div className="group relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 group-focus-within:text-yellow-500 transition-colors">
                                        <Lock className="w-5 h-5" />
                                    </div>
                                    <input 
                                        type="password" 
                                        name="password" 
                                        value={credentials.password} 
                                        onChange={handleChange} 
                                        required 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:ring-2 ring-purple-500/50 transition-all placeholder:text-white/20 font-medium" 
                                        placeholder="••••••••" 
                                    />
                                </div>
                            </div>

                            <motion.button 
                                whileHover={{ scale: 1.02, translateY: -2 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit" 
                                disabled={isLoading}
                                className={`w-full relative overflow-hidden group/btn bg-gradient-to-r from-purple-600 to-purple-800 text-white font-black py-5 rounded-2xl shadow-[0_10px_30px_rgba(109,40,217,0.3)] transition-all flex items-center justify-center gap-3 ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-purple-500/40'}`}
                            >
                                {isLoading ? (
                                    <motion.div 
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full"
                                    />
                                ) : (
                                    <>
                                        <span>Sign into Portal</span>
                                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <button 
                        onClick={() => navigate('/')}
                        className="text-purple-300/40 hover:text-white text-sm font-bold transition-colors flex items-center gap-2 mx-auto"
                    >
                        Back to Main Site
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
