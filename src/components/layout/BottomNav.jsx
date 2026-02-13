import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Grid, Ticket, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const BottomNav = () => {
    const location = useLocation();
    const { user } = useAuth();
    const isOrganizer = location.pathname.startsWith('/organizer');

    if (isOrganizer) return null;

    const navItems = [
        { icon: Home, label: 'Home', path: '/' },
        { icon: Compass, label: 'Events', path: '/events' },
        { icon: Grid, label: 'Categories', path: '/categories' },
        { icon: Ticket, label: 'Tickets', path: '/tickets' },
        { icon: User, label: user ? 'Profile' : 'Login', path: user ? '/profile' : '/login' },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-dark-950/95 backdrop-blur-xl border-t border-white/5 md:hidden pb-safe safe-area-bottom">
            <div className="flex items-center justify-around h-16 px-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.label}
                            to={item.path}
                            className="relative flex flex-col items-center justify-center p-1 w-full h-full"
                        >
                            <div className="relative p-1.5 rounded-xl transition-all duration-300">
                                {isActive && (
                                    <motion.div
                                        layoutId="bottomNavGlow"
                                        className="absolute inset-0 bg-gold-400/20 rounded-xl"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <Icon
                                    size={24}
                                    className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-gold-400' : 'text-cream-200/50'}`}
                                    strokeWidth={isActive ? 2.5 : 2}
                                />
                            </div>
                            <span className={`text-[10px] font-medium mt-0.5 transition-colors duration-300 ${isActive ? 'text-gold-400' : 'text-cream-200/50'}`}>
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default BottomNav;
