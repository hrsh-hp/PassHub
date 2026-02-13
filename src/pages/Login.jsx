import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login, user, loading } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();
    const location = useLocation();

    // Redirect if already logged in
    React.useEffect(() => {
        if (!loading && user) {
            if (user.role === 'organizer') {
                window.location.href = '/organizer';
            } else {
                navigate('/');
            }
        }
    }, [user, loading, navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const result = login(email, password);
        setIsLoading(false);

        if (result.success) {
            addToast('Welcome back to VelvetPass', 'success');
            const from = location.state?.from || '/';
            // If organizer, redirect to dashboard by default if no from state
            if (email.includes('admin') && from === '/') {
                // Force hard navigation to ensure clean state and avoid blank screen
                window.location.href = '/organizer';
            } else {
                navigate(from);
            }
        } else {
            addToast(result.error, 'error');
        }
    };

    const fillCredentials = (type) => {
        if (type === 'user') {
            setEmail('demo@ticketapp.com');
            setPassword('demo123');
        } else {
            setEmail('admin@velvetpass.com');
            setPassword('admin123');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2670&auto=format&fit=crop"
                    alt="Background"
                    className="w-full h-full object-cover opacity-20 blur-sm"
                />
                <div className="absolute inset-0 bg-dark-950/80" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-md bg-dark-900/80 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl"
            >
                <div className="text-center mb-8">
                    <h1 className="font-heading font-bold text-3xl mb-2">Velvet<span className="text-gold-400">Pass</span></h1>
                    <p className="text-cream-200/60">Unlock exclusive experiences</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <Input
                        label="Email"
                        type="email"
                        icon={Mail}
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        icon={Lock}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full"
                        isLoading={isLoading}
                        icon={ArrowRight}
                    >
                        Sign In
                    </Button>
                </form>

                <div className="mt-8 pt-6 border-t border-white/5">
                    <p className="text-xs text-center text-cream-200/40 mb-4">FOR DEMO PURPOSES ONLY</p>
                    <div className="flex gap-4">
                        <button
                            onClick={() => fillCredentials('user')}
                            className="flex-1 py-2 px-4 rounded bg-white/5 hover:bg-white/10 text-xs text-cream-200 transition-colors"
                        >
                            User Login
                        </button>
                        <button
                            onClick={() => fillCredentials('organizer')}
                            className="flex-1 py-2 px-4 rounded bg-white/5 hover:bg-white/10 text-xs text-cream-200 transition-colors"
                        >
                            Organizer Login
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
