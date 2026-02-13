import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Music, Mic2, Wrench, Trophy, Smile, Tent, Presentation,
    Martini, Palette, Sparkles, ArrowRight
} from 'lucide-react';
import { CATEGORIES } from '../constants';

// Map icon strings to components
const IconMap = {
    Music, Mic2, Wrench, Trophy, Smile, Tent, Presentation, Martini, Palette, Sparkles
};

const Categories = () => {
    return (
        <div className="pt-24 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="text-center mb-12">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-heading font-bold mb-4"
                >
                    Browse Categories
                </motion.h1>
                <p className="text-cream-200/60 max-w-2xl mx-auto">
                    Discover events curated by your interests. From intimate workshops to grand festivals.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {CATEGORIES.filter(c => c.id !== 'all').map((category, index) => {
                    const Icon = IconMap[category.icon] || Sparkles;

                    return (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Link
                                to="/events"
                                state={{ category: category.id }}
                                className="group relative block h-40 md:h-52 rounded-2xl overflow-hidden bg-dark-900 border border-white/5 hover:border-gold-400/50 transition-all duration-300"
                            >
                                {/* Background Pattern/Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-maroon-950/20 group-hover:scale-110 transition-transform duration-700" />

                                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-gold-400 group-hover:bg-gold-400 group-hover:text-maroon-950 transition-all duration-300 shadow-lg shadow-black/20">
                                        <Icon size={24} className="md:w-8 md:h-8" />
                                    </div>

                                    <h3 className="text-lg md:text-xl font-bold font-heading text-cream-100 mb-1">{category.name}</h3>

                                    <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1 text-xs text-gold-400 font-medium mt-2">
                                        <span>Explore</span>
                                        <ArrowRight size={12} />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default Categories;
