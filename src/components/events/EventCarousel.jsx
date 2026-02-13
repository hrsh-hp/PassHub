import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EventCarousel = ({ images, title }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // If only one image or no images provided
    if (!images || images.length === 0) {
        return (
            <div className="relative aspect-[16/9] md:aspect-[21/9] bg-dark-900 overflow-hidden rounded-2xl">
                <img src={images?.[0] || 'https://via.placeholder.com/800x400'} alt={title} className="w-full h-full object-cover" />
            </div>
        );
    }

    // Mock multiple images if only one provided for demo purposes
    const displayImages = images.length === 1
        ? [images[0], 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=2670&auto=format&fit=crop', 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=2670&auto=format&fit=crop']
        : images;

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % displayImages.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
    };

    return (
        <div className="relative aspect-[4/3] md:aspect-[21/9] bg-dark-900 overflow-hidden rounded-2xl group">
            <AnimatePresence mode="wait">
                <motion.img
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    src={displayImages[currentIndex]}
                    alt={`${title} - Image ${currentIndex + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-60" />

            {/* Navigation Buttons */}
            <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={prevSlide}
                    className="p-2 rounded-full bg-dark-950/50 backdrop-blur-md text-white hover:bg-gold-400 hover:text-black transition-all"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={nextSlide}
                    className="p-2 rounded-full bg-dark-950/50 backdrop-blur-md text-white hover:bg-gold-400 hover:text-black transition-all"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {displayImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? 'bg-gold-400 w-6' : 'bg-white/50 hover:bg-white'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default EventCarousel;
