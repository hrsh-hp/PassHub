import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Ticket, Calendar, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import EventCard from '../components/events/EventCard';
import { EVENTS } from '../constants';

const Home = () => {
    // Curate events
    const featuredEvent = EVENTS.find(e => e.id === 1); // Midnight Masquerade
    const upcomingEvents = EVENTS.filter(e => e.status === 'Upcoming' && e.id !== 1).slice(0, 3);
    const popularEvents = EVENTS.filter(e => e.ticketTypes.some(t => t.price > 100)).slice(0, 4); // Premium events

    // Responsive Hero Image
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && user && user.role === 'organizer') {
            navigate('/organizer');
        }
    }, [user, loading, navigate]);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const heroImage = isMobile
        ? 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop' // Mobile optimized
        : 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=2670&auto=format&fit=crop'; // Desktop widespread

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <motion.img
                        key={isMobile ? 'mobile' : 'desktop'}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        src={heroImage}
                        alt="Event Atmosphere"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/60 to-maroon-950/30" />
                    <div className="absolute inset-0 bg-gradient-to-r from-dark-950/80 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/20 text-gold-400 text-sm font-medium mb-6">
                                <Star size={14} className="fill-gold-400" />
                                <span>Premium Experiences</span>
                            </div>

                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold font-heading mb-6 leading-tight">
                                <span className="block text-cream-50 drop-shadow-lg">Unlock the</span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-200 font-extrabold tracking-wide drop-shadow-none md:drop-shadow-[0_0_25px_rgba(234,179,8,0.2)] pb-2">
                                    Extraordinary
                                </span>
                            </h1>

                            <p className="text-lg md:text-xl text-cream-200/90 mb-10 max-w-xl leading-relaxed">
                                Curated access to the world's most exclusive concerts,
                                festivals, and private gatherings.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/events">
                                    <Button variant="primary" size="lg" icon={Ticket} className="w-full sm:w-auto min-w-[160px] shadow-lg shadow-gold-500/20">
                                        Find Events
                                    </Button>
                                </Link>
                                <Button variant="outline" size="lg" icon={ArrowRight} className="w-full sm:w-auto min-w-[160px] bg-dark-950/50 backdrop-blur-sm">
                                    How it Works
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Categories Snippet - Mobile Only */}
            <section className="md:hidden -mt-10 relative z-20 px-4 mb-10">
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                    {['Music', 'Sports', 'Arts', 'Comedy'].map((cat) => (
                        <Link key={cat} to={`/categories`} className="snap-start flex-shrink-0">
                            <div className="w-32 h-20 rounded-xl bg-dark-900/80 backdrop-blur-md border border-white/10 flex items-center justify-center relative overflow-hidden group">
                                <span className="relative z-10 font-bold text-cream-100">{cat}</span>
                                <div className="absolute inset-0 bg-gold-400/5 group-hover:bg-gold-400/10 transition-colors" />
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Event Banner */}
            {featuredEvent && (
                <section className="py-10 px-4 max-w-7xl mx-auto">
                    <Link to={`/event/${featuredEvent.id}`}>
                        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9] group">
                            <img
                                src={featuredEvent.image}
                                alt={featuredEvent.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full">
                                <span className="inline-block px-3 py-1 bg-gold-400 text-maroon-950 text-xs font-bold rounded mb-3">Featured</span>
                                <h2 className="text-2xl md:text-4xl font-bold font-heading mb-2">{featuredEvent.title}</h2>
                                <div className="flex items-center gap-4 text-cream-200 text-sm md:text-base">
                                    <span className="flex items-center gap-2"><Calendar size={16} className="text-gold-400" /> {new Date(featuredEvent.date).toLocaleDateString()}</span>
                                    <span>•</span>
                                    <span>{featuredEvent.location}</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                </section>
            )}

            {/* Upcoming Section */}
            <section className="py-10 px-4 max-w-7xl mx-auto">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold font-heading">Upcoming Events</h2>
                        <p className="text-cream-200/60 mt-1">Don't miss out on these experiences</p>
                    </div>
                    <Link to="/events" className="hidden md:flex items-center gap-2 text-gold-400 hover:text-gold-300 font-medium transition-colors">
                        View All <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {upcomingEvents.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <EventCard event={event} />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Popular Section */}
            <section className="py-16 bg-dark-900/30 px-4 mt-10">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold font-heading">Trending Now</h2>
                        <Link to="/events" className="md:hidden text-gold-400 text-sm">View All</Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {popularEvents.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
