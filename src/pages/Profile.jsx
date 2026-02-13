import React from 'react';
import { User, Mail, Settings, LogOut, Ticket, Heart, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) {
        return (
            <div className="pt-32 pb-20 text-center px-4">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <User size={40} className="text-cream-200/50" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Not Signed In</h2>
                <p className="text-cream-200/60 mb-8">Please sign in to view your profile and tickets.</p>
                <Link to="/login">
                    <Button variant="primary">Sign In</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-24 px-4 max-w-3xl mx-auto min-h-screen">
            <h1 className="text-3xl font-heading font-bold mb-8">My Profile</h1>

            <div className="bg-dark-900 border border-white/5 rounded-2xl p-6 md:p-8 mb-8">
                <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 p-[2px]">
                        <div className="w-full h-full rounded-full bg-dark-900 flex items-center justify-center">
                            <span className="text-3xl font-bold text-gold-400">{user.name.charAt(0)}</span>
                        </div>
                    </div>
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
                        <div className="flex items-center justify-center md:justify-start gap-2 text-cream-200/60">
                            <Mail size={16} />
                            <span>{user.email}</span>
                        </div>
                        {user.role === 'organizer' && (
                            <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-maroon-500/20 text-maroon-400 rounded-full text-xs font-bold uppercase tracking-wider">
                                <Shield size={12} /> Organizer Account
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Link to="/tickets">
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-gold-400/30 transition-colors cursor-pointer group">
                            <Ticket size={24} className="text-gold-400 mb-3" />
                            <h3 className="font-bold group-hover:text-gold-400 transition-colors">My Tickets</h3>
                            <p className="text-sm text-cream-200/50">View your purchased events</p>
                        </div>
                    </Link>
                    <Link to="/saved">
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-gold-400/30 transition-colors cursor-pointer group">
                            <Heart size={24} className="text-red-400 mb-3" />
                            <h3 className="font-bold group-hover:text-gold-400 transition-colors">Wishlist</h3>
                            <p className="text-sm text-cream-200/50">Events you've saved</p>
                        </div>
                    </Link>
                </div>
            </div>

            <div className="bg-dark-900 border border-white/5 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Settings size={20} className="text-cream-200/50" />
                        <span>Account Settings</span>
                    </div>
                </div>
                <div className="p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Shield size={20} className="text-cream-200/50" />
                        <span>Privacy & Security</span>
                    </div>
                </div>
                <div
                    onClick={handleLogout}
                    className="p-4 hover:bg-red-500/10 cursor-pointer transition-colors flex items-center justify-between text-red-400"
                >
                    <div className="flex items-center gap-3">
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </div>
                </div>
            </div>

            <p className="text-center text-xs text-cream-200/20 mt-8">VelvetPass v1.1.0</p>
        </div>
    );
};

export default Profile;
