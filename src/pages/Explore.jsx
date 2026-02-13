import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Calendar as CalendarIcon, X, SlidersHorizontal } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import EventCard from '../components/events/EventCard';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { EVENTS, CATEGORIES } from '../constants';

const EVENTS_PER_PAGE = 8;

const Explore = () => {
    const location = useLocation();

    // Search & Filter State
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [dateFilter, setDateFilter] = useState('');
    const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
    const [sortBy, setSortBy] = useState('date'); // date, popularity, price-asc, price-desc

    // UI State
    const [showFilters, setShowFilters] = useState(false);
    const [visibleCount, setVisibleCount] = useState(EVENTS_PER_PAGE);

    // Update category if location state changes (e.g. navigation from another page)
    useEffect(() => {
        if (location.state?.category) {
            // eslint-disable-next-line
            setSelectedCategory(location.state.category);
        }
    }, [location.state]);

    // Filter Logic
    const filteredEvents = useMemo(() => {
        let result = EVENTS.filter(event => {
            const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                event.location.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesCategory = selectedCategory === 'all' ||
                event.category.toLowerCase() === selectedCategory.toLowerCase();

            const matchesDate = !dateFilter || new Date(event.date).toDateString() === new Date(dateFilter).toDateString();

            const lowestPrice = Math.min(...event.ticketTypes.map(t => t.price));
            const matchesPrice = lowestPrice >= priceRange.min && lowestPrice <= priceRange.max;

            return matchesSearch && matchesCategory && matchesDate && matchesPrice;
        });

        // Sorting
        result.sort((a, b) => {
            if (sortBy === 'date') return new Date(a.date) - new Date(b.date);
            if (sortBy === 'popularity') return b.ticketTypes.reduce((acc, t) => acc + (100 - t.available), 0) - a.ticketTypes.reduce((acc, t) => acc + (100 - t.available), 0);

            const priceA = Math.min(...a.ticketTypes.map(t => t.price));
            const priceB = Math.min(...b.ticketTypes.map(t => t.price));

            if (sortBy === 'price-asc') return priceA - priceB;
            if (sortBy === 'price-desc') return priceB - priceA;
            return 0;
        });

        return result;
    }, [searchQuery, selectedCategory, dateFilter, priceRange, sortBy]);

    // Reset visible count on filter change
    useEffect(() => {
        // eslint-disable-next-line
        setVisibleCount(EVENTS_PER_PAGE);
    }, [searchQuery, selectedCategory, dateFilter, priceRange, sortBy]);

    const visibleEvents = filteredEvents.slice(0, visibleCount);
    const hasMore = visibleCount < filteredEvents.length;

    return (
        <div className="pt-24 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row items-end gap-4 mb-8">
                <div className="flex-1 w-full">
                    <h1 className="text-3xl font-heading font-bold mb-4">Explore Events</h1>
                    <div className="flex gap-2">
                        <Input
                            icon={Search}
                            placeholder="Search events, locations..."
                            className="w-full"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <Button
                            variant="outline"
                            icon={SlidersHorizontal}
                            onClick={() => setShowFilters(!showFilters)}
                            className={`md:hidden ${showFilters ? 'bg-gold-400 text-maroon-950 border-gold-400' : ''}`}
                        >
                            Filters
                        </Button>
                    </div>
                </div>

                {/* Desktop Sort */}
                <div className="hidden md:flex items-center gap-2 min-w-[200px]">
                    <span className="text-sm text-cream-200/60">Sort by:</span>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-dark-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-400/50"
                    >
                        <option value="date">Date (Soonest)</option>
                        <option value="popularity">Popularity</option>
                        <option value="price-asc">Price (Low to High)</option>
                        <option value="price-desc">Price (High to Low)</option>
                    </select>
                </div>
            </div>

            {/* Expanded Filters */}
            <AnimatePresence>
                {(showFilters || window.innerWidth >= 768) && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className={`mb-8 overflow-hidden ${!showFilters ? 'hidden md:block' : ''}`}
                    >
                        <div className="bg-dark-900/50 p-6 rounded-xl border border-white/5 space-y-6">
                            {/* Categories */}
                            <div>
                                <h3 className="text-sm font-medium text-cream-200 mb-3">Categories</h3>
                                <div className="flex flex-wrap gap-2">
                                    {CATEGORIES.map(category => (
                                        <button
                                            key={category.id}
                                            onClick={() => setSelectedCategory(category.id === selectedCategory ? 'all' : category.id)}
                                            className={`
                                                px-4 py-2 rounded-full text-sm font-medium transition-all border
                                                ${selectedCategory === category.id
                                                    ? 'bg-gold-400 text-maroon-950 border-gold-400 font-bold shadow-lg shadow-gold-500/20'
                                                    : 'bg-white/5 border-white/5 text-cream-200 hover:bg-white/10 hover:border-white/10'}
                                            `}
                                        >
                                            {category.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/5">
                                {/* Date Filter */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-cream-200">Date</label>
                                    <div className="relative">
                                        <CalendarIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream-200/50" />
                                        <input
                                            type="date"
                                            value={dateFilter}
                                            onChange={(e) => setDateFilter(e.target.value)}
                                            className="w-full bg-dark-950 border border-white/10 rounded-lg pl-10 pr-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-400/50"
                                        />
                                    </div>
                                </div>

                                {/* Price Filter */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between">
                                        <label className="text-sm font-medium text-cream-200">Price Range</label>
                                        <span className="text-xs text-gold-400">${priceRange.min} - ${priceRange.max}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="1000"
                                        step="10"
                                        value={priceRange.max}
                                        onChange={(e) => setPriceRange(prev => ({ ...prev, max: parseInt(e.target.value) }))}
                                        className="w-full accent-gold-400 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                                    />
                                </div>

                                {/* Sort (Mobile Only) */}
                                <div className="md:hidden flex flex-col gap-2">
                                    <label className="text-sm font-medium text-cream-200">Sort By</label>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="w-full bg-dark-950 border border-white/10 rounded-lg px-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-400/50"
                                    >
                                        <option value="date">Date (Soonest)</option>
                                        <option value="popularity">Popularity</option>
                                        <option value="price-asc">Price (Low to High)</option>
                                        <option value="price-desc">Price (High to Low)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Active Filters Summary */}
                            {(dateFilter || selectedCategory !== 'all' || priceRange.max < 1000) && (
                                <div className="flex items-center justify-between pt-2">
                                    <span className="text-xs text-cream-200/50">
                                        Showing {filteredEvents.length} results
                                    </span>
                                    <button
                                        onClick={() => {
                                            setSearchQuery('');
                                            setSelectedCategory('all');
                                            setDateFilter('');
                                            setPriceRange({ min: 0, max: 1000 });
                                        }}
                                        className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
                                    >
                                        <X size={12} /> Clear Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                    {visibleEvents.map((event) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            layout
                        >
                            <EventCard event={event} />
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Empty State */}
                {filteredEvents.length === 0 && (
                    <div className="col-span-full py-20 text-center">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
                            <Search size={32} className="text-cream-200/30" />
                        </div>
                        <h3 className="text-xl font-medium text-cream-100 mb-2">No events found</h3>
                        <p className="text-cream-200/60 max-w-md mx-auto mb-6">
                            We couldn't find any events matching your current filters.
                        </p>
                        <Button
                            variant="primary"
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedCategory('all');
                                setDateFilter('');
                                setPriceRange({ min: 0, max: 1000 });
                            }}
                        >
                            Clear All Filters
                        </Button>
                    </div>
                )}
            </div>

            {/* Pagination / Load More */}
            {hasMore && (
                <div className="mt-12 text-center">
                    <Button
                        variant="outline"
                        onClick={() => setVisibleCount(prev => prev + EVENTS_PER_PAGE)}
                        className="min-w-[200px]"
                    >
                        Load More Events
                    </Button>
                    <p className="text-xs text-cream-200/30 mt-4">
                        Showing {visibleCount} of {filteredEvents.length} events
                    </p>
                </div>
            )}
        </div>
    );
};

export default Explore;
