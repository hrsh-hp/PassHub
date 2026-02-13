import React, { useState } from 'react';
import { User, Bell, Palette, Shield, Save } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const Settings = () => {
    const { user } = useAuth();
    const { addToast } = useToast();
    const [activeTab, setActiveTab] = useState('profile');

    // Mock State
    const [formData, setFormData] = useState({
        name: user?.name || 'Organizer Name',
        email: user?.email || 'organizer@velvetpass.com',
        bio: 'Premium event organization since 2023.',
        notifications: {
            email: true,
            push: false,
            sms: true
        },
        theme: 'dark'
    });

    const handleSave = () => {
        addToast('Settings saved successfully', 'success');
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'appearance', label: 'Appearance', icon: Palette },
        { id: 'security', label: 'Security', icon: Shield },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-heading font-bold mb-8">Settings</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="space-y-2">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                        ? 'bg-gold-400/10 text-gold-400 border border-gold-400/20'
                                        : 'text-cream-200/60 hover:text-cream-100 hover:bg-white/5'
                                    }`}
                            >
                                <Icon size={18} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Content */}
                <div className="md:col-span-3 bg-dark-900 border border-white/5 rounded-xl p-8 min-h-[500px]">
                    {activeTab === 'profile' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h2 className="text-xl font-bold mb-4">Public Profile</h2>

                            <div className="flex items-center gap-6 mb-8">
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-400 to-maroon-600 flex items-center justify-center text-3xl font-bold border-2 border-dark-950 shadow-xl">
                                    {formData.name.charAt(0)}
                                </div>
                                <Button variant="outline" size="sm">Change Avatar</Button>
                            </div>

                            <Input
                                label="Display Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />

                            <Input
                                label="Email Address"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />

                            <div>
                                <label className="block text-sm font-medium text-cream-200 mb-2">Bio</label>
                                <textarea
                                    className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-cream-100 focus:outline-none focus:border-gold-400/50 min-h-[100px]"
                                    value={formData.bio}
                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                />
                            </div>

                            <div className="pt-4 border-t border-white/5">
                                <Button variant="primary" onClick={handleSave} icon={Save}>Save Changes</Button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h2 className="text-xl font-bold mb-4">Notification Preferences</h2>

                            <div className="space-y-4">
                                {Object.entries(formData.notifications).map(([key, value]) => (
                                    <div key={key} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
                                        <span className="capitalize font-medium text-cream-100">{key} Notifications</span>
                                        <button
                                            onClick={() => setFormData({
                                                ...formData,
                                                notifications: { ...formData.notifications, [key]: !value }
                                            })}
                                            className={`w-12 h-6 rounded-full p-1 transition-colors ${value ? 'bg-gold-400' : 'bg-white/10'}`}
                                        >
                                            <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${value ? 'translate-x-6' : 'translate-x-0'}`} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-4 border-t border-white/5">
                                <Button variant="primary" onClick={handleSave} icon={Save}>Save Preferences</Button>
                            </div>
                        </div>
                    )}

                    {/* Placeholders for other tabs */}
                    {(activeTab === 'appearance' || activeTab === 'security') && (
                        <div className="flex flex-col items-center justify-center h-full text-center py-20 opacity-50">
                            <Palette size={48} className="mb-4" />
                            <h3 className="text-lg font-medium">Coming Soon</h3>
                            <p className="text-sm">This section is under development.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
