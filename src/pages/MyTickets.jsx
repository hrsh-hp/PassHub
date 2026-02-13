import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket as TicketIcon, Calendar, MapPin, QrCode } from 'lucide-react';
import Button from '../components/ui/Button';
import { useTicket } from '../context/TicketContext';
import { Link } from 'react-router-dom';

const MyTickets = () => {
    const { tickets } = useTicket();

    return (
        <div className="pt-24 pb-24 px-4 max-w-3xl mx-auto min-h-screen">
            <h1 className="text-3xl font-heading font-bold mb-8">My Tickets</h1>

            {tickets.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/5">
                    <TicketIcon size={48} className="mx-auto text-cream-200/20 mb-4" />
                    <h3 className="text-xl font-medium mb-2">No tickets yet</h3>
                    <p className="text-cream-200/60 mb-6">You haven't purchased any tickets yet.</p>
                    <Link to="/explore">
                        <Button variant="primary">Browse Events</Button>
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    <AnimatePresence>
                        {tickets.map((ticket, index) => (
                            <motion.div
                                key={ticket.qrCode}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="relative bg-dark-900 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-lg shadow-black/50"
                            >
                                {/* Event Info */}
                                <div className="flex-1 p-6 border-r border-dashed border-white/10 relative">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-6 h-6 bg-dark-950 rounded-full" />
                                    <div className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/2 w-6 h-6 bg-dark-950 rounded-full" />
                                    <div className="absolute right-0 bottom-0 translate-y-1/2 translate-x-1/2 w-6 h-6 bg-dark-950 rounded-full" />

                                    <h3 className="text-xl font-bold text-cream-50 mb-1">{ticket.eventTitle}</h3>
                                    <p className="text-gold-400 font-medium text-sm mb-4">{ticket.type}</p>

                                    <div className="space-y-2 text-sm text-cream-200/70">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={14} />
                                            <span>{new Date(ticket.date).toLocaleDateString()} • {new Date(ticket.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin size={14} />
                                            <span>{ticket.location}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* QR Code Section */}
                                <div className="relative p-6 bg-white/5 flex flex-col items-center justify-center min-w-[200px]">
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 bg-dark-950 rounded-full" />

                                    <div className="bg-white p-2 rounded-lg mb-2">
                                        {/* In a real app we would use a QR library, here just an icon for mock */}
                                        <QrCode size={80} className="text-black" />
                                    </div>
                                    <p className="text-[10px] font-mono text-cream-200/40 uppercase tracking-widest">{ticket.id.slice(-8)}</p>
                                    <span className="text-xs text-green-400 mt-2 font-bold px-2 py-0.5 bg-green-500/10 rounded">VALID</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default MyTickets;
