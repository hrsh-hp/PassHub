import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Calendar,
    PlusCircle,
    ScanLine,
    Users,
    Settings,
    LogOut,
    Menu,
    X,
    Bell,
    ChevronDown,
    Search
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

const OrganizerLayout = () => {
    const { user, logout, loading } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    useEffect(() => {
        if (!loading && (!user || user.role !== 'organizer')) {
            navigate('/');
        }
    }, [user, loading, navigate]);

    // Show nothing while checking auth status
    if (loading) return null;

    // Don't render layout content while redirecting or checks are running
    if (!user || user.role !== 'organizer') return null;

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/organizer' },
        { icon: Calendar, label: 'Events', path: '/organizer/events' },
        { icon: PlusCircle, label: 'Create Event', path: '/organizer/create' },
        { icon: ScanLine, label: 'Scanner', path: '/organizer/scanner' },
        { icon: Users, label: 'B2B', path: '/organizer/b2b' },
        { icon: Settings, label: 'Settings', path: '/organizer/settings' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="flex min-h-screen bg-dark-950 text-cream-100">
            {/* Sidebar (Desktop) */}
            <aside className="w-64 fixed inset-y-0 left-0 z-50 bg-dark-900 border-r border-white/5 hidden md:flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-white/5">
                    <Link to="/organizer" className="font-heading font-bold text-xl tracking-wide text-cream-100">
                        Velvet<span className="text-gold-400">Admin</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`
                                    flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative group
                                    ${isActive
                                        ? 'text-gold-400 bg-gold-400/5'
                                        : 'text-cream-200/60 hover:text-cream-100 hover:bg-white/5'}
                                `}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="organizerSidebar"
                                        className="absolute inset-0 bg-gold-400/10 rounded-lg -z-10 border-l-2 border-gold-400"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <Icon size={20} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/5 relative">
                    <div
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                    >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-maroon-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-black/20">
                            {user?.name?.charAt(0) || 'O'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user?.name || 'Organizer'}</p>
                            <p className="text-xs text-cream-200/40 truncate">{user?.email}</p>
                        </div>
                        <ChevronDown size={14} className={`text-cream-200/40 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                    </div>

                    <AnimatePresence>
                        {showProfileMenu && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute bottom-full left-4 right-4 mb-2 bg-dark-900 border border-white/10 rounded-xl shadow-xl overflow-hidden z-50"
                            >
                                <Link
                                    to="/organizer/settings"
                                    onClick={() => setShowProfileMenu(false)}
                                    className="flex items-center gap-2 px-4 py-3 text-sm text-cream-200 hover:bg-white/5 hover:text-white transition-colors"
                                >
                                    <Settings size={16} /> Settings
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 px-4 py-3 w-full text-sm text-red-400 hover:bg-red-400/10 transition-colors border-t border-white/5"
                                >
                                    <LogOut size={16} /> Sign Out
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
                        />
                        <motion.aside
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed inset-y-0 left-0 z-50 w-64 bg-dark-900 border-r border-white/5 md:hidden flex flex-col"
                        >
                            <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
                                <span className="font-heading font-bold text-xl tracking-wide text-cream-100">
                                    Velvet<span className="text-gold-400">Admin</span>
                                </span>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="text-cream-200 hover:text-white">
                                    <X size={24} />
                                </button>
                            </div>
                            <nav className="flex-1 px-4 py-6 space-y-1">
                                {menuItems.map((item) => {
                                    const isActive = location.pathname === item.path;
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className={`
                                                flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors
                                                ${isActive ? 'text-gold-400 bg-gold-400/5' : 'text-cream-200/60 hover:text-cream-100 hover:bg-white/5'}
                                            `}
                                        >
                                            <Icon size={20} />
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </nav>
                            <div className="p-4 border-t border-white/5">
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 px-3 py-2 w-full text-sm font-medium text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                                >
                                    <LogOut size={20} /> Sign Out
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <main className="flex-1 md:ml-64 min-h-screen flex flex-col transition-all duration-300">
                {/* Top Header */}
                <header className="h-16 bg-dark-950/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="md:hidden text-cream-200 hover:text-white p-1"
                        >
                            <Menu size={24} />
                        </button>

                        {/* Search Bar (Desktop) */}
                        <div className="hidden md:flex items-center relative">
                            <Search size={16} className="absolute left-3 text-cream-200/40" />
                            <input
                                type="text"
                                placeholder="Search events, orders..."
                                className="bg-white/5 border border-white/5 rounded-full pl-10 pr-4 py-1.5 text-sm text-cream-100 focus:outline-none focus:border-gold-400/30 focus:bg-white/10 transition-all w-64"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-cream-200 hover:text-white transition-colors rounded-full hover:bg-white/5">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-dark-950" />
                        </button>
                        <div className="md:hidden w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-maroon-600 flex items-center justify-center text-xs font-bold shadow-lg">
                            {user?.name?.charAt(0) || 'O'}
                        </div>
                    </div>
                </header>

                <div className="flex-1 p-4 md:p-8 overflow-x-hidden">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default OrganizerLayout;
