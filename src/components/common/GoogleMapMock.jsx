import React from 'react';
import { MapPin } from 'lucide-react';

const GoogleMapMock = ({ location }) => {
    return (
        <div className="relative w-full h-full bg-dark-800 rounded-xl overflow-hidden border border-white/5 group">
            {/* Fallback Image / Static Map lookalike */}
            <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop"
                alt="Map location"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity filter grayscale"
            />

            <div className="absolute inset-0 bg-dark-950/20" />

            {/* Center Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative">
                    <div className="w-4 h-4 rounded-full bg-gold-400 animate-ping absolute inset-0 opacity-75"></div>
                    <MapPin size={32} className="text-gold-400 relative z-10 fill-maroon-950" />
                </div>
                <div className="mt-2 px-3 py-1 bg-dark-950/90 backdrop-blur text-xs font-bold rounded-lg shadow-xl border border-gold-400/20 text-cream-100">
                    {location}
                </div>
            </div>

            <div className="absolute bottom-3 right-3 text-[10px] text-cream-200/50">
                Google Map Mock
            </div>
        </div>
    );
};

export default GoogleMapMock;
