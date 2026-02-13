import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, User, Menu, X, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

const Navbar = () => {
    // eslint-disable-next-line no-unused-vars
    const { user, logout } = useAuth();
    const location = useLocation();
    const isOrganizer = location.pathname.startsWith('/organizer');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (isOrganizer) return null;

    return (
        <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-dark-950/90 backdrop-blur-md border-b border-white/5 py-2' : 'bg-transparent py-4'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-maroon-800 to-gold-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span className="font-heading font-bold text-lg text-white">V</span>
                        </div>
                        <span className="font-heading font-bold text-xl tracking-wide text-cream-100">
                            Velvet<span className="text-gold-400">Pass</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <NavLink to="/" label="Home" active={location.pathname === '/'} />
                        <NavLink to="/events" label="Events" active={location.pathname === '/events'} />
                        <NavLink to="/categories" label="Categories" active={location.pathname === '/categories'} />
                        <NavLink to="/tickets" label="My Tickets" active={location.pathname === '/tickets'} />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <Link to="/events">
                            <button className="text-cream-200 hover:text-gold-400 transition-colors p-2 rounded-full hover:bg-white/5">
                                <Search size={20} />
                            </button>
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-3">
                                {user.role === 'organizer' && (
                                    <Link to="/organizer">
                                        <Button variant="outline" size="sm" className="hidden md:flex border-gold-400 text-gold-400 hover:bg-gold-400/10">
                                            Dashboard
                                        </Button>
                                        <button className="md:hidden text-gold-400 hover:text-gold-300 p-2">
                                            <LayoutDashboard size={20} />
                                        </button>
                                    </Link>
                                )}
                                <button className="text-cream-200 hover:text-gold-400 transition-colors p-2 relative rounded-full hover:bg-white/5">
                                    <Bell size={20} />
                                    <span className="absolute top-2 right-2 w-2 h-2 bg-maroon-500 rounded-full border border-dark-950"></span>
                                </button>
                                <Link to="/profile">
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 p-[1px] cursor-pointer hover:scale-105 transition-transform">
                                        <div className="w-full h-full rounded-full bg-dark-900 flex items-center justify-center">
                                            <span className="font-bold text-gold-400 text-sm">
                                                {user.name.charAt(0)}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ) : (
                            <Link to="/login">
                                <Button variant="primary" size="sm" className="hidden md:flex">Sign In</Button>
                                <button className="md:hidden p-2 text-gold-400"><User size={24} /></button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, label, active }) => (
    <Link
        to={to}
        className={`text-sm font-medium transition-colors relative group ${active ? 'text-gold-400' : 'text-cream-200 hover:text-cream-100'
            }`}
    >
        {label}
        <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gold-400 transform origin-left transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
            }`} />
    </Link>
);

export default Navbar;
