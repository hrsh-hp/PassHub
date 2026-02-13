import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Clock, Share2, Heart, ArrowLeft, Ticket, Check } from 'lucide-react';
import Button from '../components/ui/Button';
import EventCarousel from '../components/events/EventCarousel';
import GoogleMapMock from '../components/common/GoogleMapMock';
import { EVENTS } from '../constants';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useTicket } from '../context/TicketContext';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { isInWishlist, toggleWishlist } = useWishlist();
    const { buyTicket } = useTicket();

    const event = EVENTS.find(e => e.id === Number(id));
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [showCheckout, setShowCheckout] = useState(false);
    const [isBuying, setIsBuying] = useState(false);

    if (!event) return <div className="pt-24 text-center">Event not found</div>;

    const isSaved = isInWishlist(event.id);

    const handleBuy = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setIsBuying(true);
        // Simulate API
        await new Promise(resolve => setTimeout(resolve, 1500));
        const success = buyTicket(event.id, selectedTicket.id, quantity);
        setIsBuying(false);
        if (success) {
            setShowCheckout(false);
            navigate('/tickets');
        }
    };

    const fees = selectedTicket ? (selectedTicket.price * quantity * 0.15) : 0;
    const total = selectedTicket ? (selectedTicket.price * quantity + fees) : 0;

    return (
        <div className="pb-32 bg-dark-950 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 pt-24">
                <Button
                    variant="ghost"
                    icon={ArrowLeft}
                    onClick={() => navigate(-1)}
                    className="mb-6 hover:bg-white/5"
                >
                    Back to Events
                </Button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Media & details */}
                    <div className="lg:col-span-2 space-y-8">
                        <EventCarousel images={[event.image]} title={event.title} />

                        <div className="flex justify-between items-start">
                            <div>
                                <span className="inline-block px-3 py-1 bg-gold-400/10 border border-gold-400/20 text-gold-400 text-xs font-bold rounded mb-3">
                                    {event.category}
                                </span>
                                <h1 className="text-3xl md:text-5xl font-heading font-bold mb-4">{event.title}</h1>
                                <p className="text-lg text-cream-200/80">Hosted by <span className="text-gold-400 font-medium">{event.organizer}</span></p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => toggleWishlist(event.id)} className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors border border-white/5">
                                    <Heart className={isSaved ? 'fill-red-500 text-red-500' : 'text-cream-200'} />
                                </button>
                                <button className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors border border-white/5">
                                    <Share2 className="text-cream-200" />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white/5 rounded-xl border border-white/5">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-dark-950 rounded-lg">
                                    <Calendar className="text-gold-400" />
                                </div>
                                <div>
                                    <h3 className="font-bold mb-1">Date and Time</h3>
                                    <p className="text-cream-200/80">{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    <p className="text-cream-200/60 text-sm">Doors open 1 hour before</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-dark-950 rounded-lg">
                                    <MapPin className="text-gold-400" />
                                </div>
                                <div>
                                    <h3 className="font-bold mb-1">Location</h3>
                                    <p className="text-cream-200/80">{event.location}</p>
                                    <p className="text-cream-200/60 text-sm">View on map for directions</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold font-heading">About this Event</h2>
                            <p className="text-cream-200/80 leading-relaxed text-lg">
                                {event.description}
                            </p>
                            <p className="text-cream-200/60">
                                Join us for an unforgettable experience. {event.title} promises to be the highlight of your year.
                                Secure your tickets now before they sell out.
                            </p>
                        </div>

                        {/* Map Section */}
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold font-heading">Venue</h2>
                            <div className="h-64 rounded-xl overflow-hidden">
                                <GoogleMapMock location={event.location} />
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Booking (Sticky on Desktop) */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 bg-dark-900 border border-white/5 rounded-xl p-6 shadow-xl space-y-6">
                            <h3 className="text-xl font-bold font-heading">Select Tickets</h3>

                            <div className="space-y-3">
                                {event.ticketTypes.map((ticket) => (
                                    <div
                                        key={ticket.id}
                                        onClick={() => ticket.available > 0 && setSelectedTicket(ticket)}
                                        className={`
                                            p-4 rounded-lg border cursor-pointer transition-all flex justify-between items-center group
                                            ${selectedTicket?.id === ticket.id
                                                ? 'bg-gold-400/10 border-gold-400'
                                                : 'bg-dark-950 border-white/5 hover:border-gold-400/30'}
                                            ${ticket.available === 0 ? 'opacity-50 cursor-not-allowed' : ''}
                                        `}
                                    >
                                        <div>
                                            <p className="font-bold">{ticket.name}</p>
                                            <p className="text-xs text-cream-200/50">{ticket.available} remaining</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gold-400">${ticket.price}</p>
                                            {selectedTicket?.id === ticket.id && <Check size={16} className="text-gold-400 ml-auto mt-1" />}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {selectedTicket && (
                                <div className="space-y-4 pt-4 border-t border-white/5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Quantity</span>
                                        <div className="flex items-center gap-3 bg-dark-950 rounded-lg p-1">
                                            <button
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                className="w-8 h-8 flex items-center justify-center hover:bg-white/5 rounded transition-colors"
                                            >-</button>
                                            <span className="font-bold w-4 text-center">{quantity}</span>
                                            <button
                                                onClick={() => setQuantity(Math.min(10, quantity + 1))}
                                                className="w-8 h-8 flex items-center justify-center hover:bg-white/5 rounded transition-colors"
                                            >+</button>
                                        </div>
                                    </div>

                                    <div className="space-y-2 text-sm text-cream-200/60">
                                        <div className="flex justify-between">
                                            <span>Subtotal</span>
                                            <span>${selectedTicket.price * quantity}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Service Fee (15%)</span>
                                            <span>${fees.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-white/5">
                                            <span>Total</span>
                                            <span className="text-gold-400">${total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <Button
                                variant="primary"
                                className="w-full h-12"
                                disabled={!selectedTicket}
                                onClick={() => setShowCheckout(true)}
                                icon={Ticket}
                            >
                                {user ? 'Proceed to Checkout' : 'Login to Buy'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Sticky CTA */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-dark-950/90 backdrop-blur-xl border-t border-white/10 z-30 pb-safe">
                <div className="flex items-center gap-4 max-w-7xl mx-auto">
                    <div className="flex-1">
                        <p className="text-xs text-cream-200/60">Starting from</p>
                        <p className="font-bold text-gold-400 text-lg">
                            ${Math.min(...event.ticketTypes.map(t => t.price))}
                        </p>
                    </div>
                    <Button
                        variant="primary"
                        className="flex-1 shadow-lg shadow-gold-500/20"
                        onClick={() => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            // Ideally scroll to ticket section
                            document.querySelector('.lg\\:col-span-1')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        Get Tickets
                    </Button>
                </div>
            </div>

            {/* Checkout Modal */}
            <AnimatePresence>
                {showCheckout && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-dark-900 border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
                        >
                            <div className="p-6 border-b border-white/5">
                                <h2 className="text-2xl font-bold font-heading">Checkout</h2>
                            </div>
                            <div className="p-6 space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-20 h-20 rounded-lg bg-white/5 flex-shrink-0 overflow-hidden">
                                        <img src={event.image} alt="" className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">{event.title}</h3>
                                        <p className="text-sm text-cream-200/60">{new Date(event.date).toLocaleDateString()}</p>
                                        <p className="text-sm text-gold-400 mt-1">{selectedTicket?.name} x {quantity}</p>
                                    </div>
                                </div>

                                <div className="space-y-3 bg-white/5 p-4 rounded-xl">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-cream-200/60">Ticket Price</span>
                                        <span>${selectedTicket?.price}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-cream-200/60">Fees</span>
                                        <span>${(fees / quantity).toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-white/5 pt-2 flex justify-between font-bold">
                                        <span>Total per ticket</span>
                                        <span>${((total / quantity)).toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center text-xl font-bold">
                                    <span>Total to Pay</span>
                                    <span className="text-gold-400">${total.toFixed(2)}</span>
                                </div>
                            </div>
                            <div className="p-6 bg-dark-950 border-t border-white/5 flex gap-4">
                                <Button variant="ghost" onClick={() => setShowCheckout(false)} className="flex-1">Cancel</Button>
                                <Button
                                    variant="primary"
                                    onClick={handleBuy}
                                    isLoading={isBuying}
                                    className="flex-[2] shadow-lg shadow-gold-500/20"
                                >
                                    Confirm Payment
                                </Button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default EventDetails;
