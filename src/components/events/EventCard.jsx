import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '../../context/WishlistContext';

const EventCard = ({ event }) => {
    const { isInWishlist, toggleWishlist } = useWishlist();
    const isSaved = isInWishlist(event.id);

    // Format date
    const date = new Date(event.date);
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

    // Get lowest price
    const lowestPrice = Math.min(...event.ticketTypes.map(t => t.price));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="group relative bg-dark-900 border border-white/5 rounded-xl overflow-hidden shadow-lg hover:shadow-gold-500/10 transition-all duration-300"
        >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-80" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-2 py-1 bg-dark-950/80 backdrop-blur-sm border border-white/10 rounded text-xs font-medium text-cream-200">
                    {event.category}
                </div>

                {/* Wishlist Button */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(event.id);
                    }}
                    className="absolute top-3 right-3 p-2 bg-dark-950/80 backdrop-blur-sm border border-white/10 rounded-full hover:bg-white/10 transition-colors"
                >
                    <Heart size={18} className={isSaved ? 'fill-red-500 text-red-500' : 'text-cream-200'} />
                </button>
            </div>

            {/* Content */}
            <Link to={`/event/${event.id}`} className="block p-4">
                <div className="flex items-start justify-between mb-2">
                    <h3 className="font-heading font-semibold text-lg text-cream-50 group-hover:text-gold-400 transition-colors line-clamp-1">
                        {event.title}
                    </h3>
                </div>

                <div className="flex flex-col gap-2 mb-4">
                    <div className="flex items-center gap-2 text-cream-200/70 text-sm">
                        <Calendar size={14} className="text-gold-500" />
                        <span>{dateStr} • {timeStr}</span>
                    </div>
                    <div className="flex items-center gap-2 text-cream-200/70 text-sm">
                        <MapPin size={14} className="text-gold-500" />
                        <span className="truncate">{event.location}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                    <div className="flex flex-col">
                        <span className="text-xs text-cream-200/50">Starting from</span>
                        <span className="font-bold text-gold-400">${lowestPrice}</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded border ${event.status === 'Upcoming' ? 'border-green-500/30 text-green-400' :
                        event.status === 'Sold Out' ? 'border-red-500/30 text-red-400' :
                            'border-gray-500/30 text-gray-400'
                        }`}>
                        {event.status}
                    </span>
                </div>
            </Link>
        </motion.div>
    );
};

export default EventCard;
