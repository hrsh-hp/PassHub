import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Button from '../components/ui/Button';
import EventCard from '../components/events/EventCard';
import { useWishlist } from '../context/WishlistContext';
import { EVENTS } from '../constants';
import { Link } from 'react-router-dom';

const SavedEvents = () => {
    const { wishlist } = useWishlist();

    const savedEvents = EVENTS.filter(event => wishlist.includes(event.id));

    return (
        <div className="pt-24 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
            <h1 className="text-3xl font-heading font-bold mb-8">Saved Events</h1>

            {savedEvents.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/5">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Heart size={32} className="text-cream-200/30" />
                    </div>
                    <h3 className="text-xl font-medium mb-2">No saved events</h3>
                    <p className="text-cream-200/60 mb-6">Events you mark as favorite will appear here.</p>
                    <Link to="/explore">
                        <Button variant="primary">Browse Events</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence>
                        {savedEvents.map((event) => (
                            <motion.div
                                key={event.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                            >
                                <EventCard event={event} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default SavedEvents;
