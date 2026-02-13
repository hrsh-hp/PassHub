import React, { useState } from 'react';
import { Search, Filter, Plus, MoreVertical, Calendar, MapPin, Edit, Trash2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { EVENTS } from '../../constants';

const Events = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Using mock data for now, in real app this would be state initialized from API
    const [events, setEvents] = useState(EVENTS);

    const filteredEvents = events.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || event.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            setEvents(events.filter(e => e.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-3xl font-heading font-bold">Events</h1>
                <Link to="/organizer/create">
                    <Button variant="primary" icon={Plus}>Create Event</Button>
                </Link>
            </div>

            {/* Filters */}
            <div className="bg-dark-900 border border-white/5 rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between">
                <div className="flex-1 max-w-md">
                    <Input
                        icon={Search}
                        placeholder="Search events..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-dark-950"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                    {['All', 'Upcoming', 'Past', 'Draft'].map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${statusFilter === status
                                ? 'bg-gold-400 text-maroon-950'
                                : 'bg-white/5 text-cream-200 hover:bg-white/10'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Events Table/Grid */}
            <div className="bg-dark-900 border border-white/5 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/5 text-xs uppercase tracking-wider text-cream-200/60">
                                <th className="p-4">Event</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Location</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Sales</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredEvents.map((event) => {
                                const ticketTypes = event.ticketTypes || [];
                                const total = ticketTypes.reduce((acc, t) => acc + (parseInt(t.quantity) || 100), 0);
                                const sold = ticketTypes.reduce((acc, t) => {
                                    const qty = parseInt(t.quantity) || 100;
                                    const avail = t.available !== undefined ? parseInt(t.available) : qty;
                                    return acc + (qty - avail);
                                }, 0);
                                const percent = total > 0 ? Math.round((sold / total) * 100) : 0;

                                return (
                                    <tr key={event.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                                                    <img src={event.image || event.bannerDesktop} alt="" className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-cream-100 line-clamp-1">{event.title}</h3>
                                                    <p className="text-xs text-cream-200/50">{event.category}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2 text-sm text-cream-200">
                                                <Calendar size={14} className="text-gold-400" />
                                                {new Date(event.date || (event.dates && event.dates[0]?.date) || Date.now()).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2 text-sm text-cream-200">
                                                <MapPin size={14} className="text-gold-400" />
                                                <span className="truncate max-w-[150px]">{event.location}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${event.status === 'Upcoming' ? 'bg-green-500/10 text-green-400' :
                                                event.status === 'Past' ? 'bg-white/10 text-cream-200/50' :
                                                    'bg-yellow-500/10 text-yellow-400'
                                                }`}>
                                                {event.status || 'Draft'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="w-32">
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span>{sold}/{total}</span>
                                                    <span className="text-gold-400">{percent}%</span>
                                                </div>
                                                <div className="w-full bg-dark-950 h-1.5 rounded-full overflow-hidden">
                                                    <div className="bg-gold-400 h-full rounded-full" style={{ width: `${percent}%` }} />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link to={`/event/${event.id}`} target="_blank">
                                                    <button className="p-2 hover:bg-white/10 rounded-lg text-cream-200 hover:text-white transition-colors" title="View Public Page">
                                                        <Eye size={16} />
                                                    </button>
                                                </Link>
                                                <Link to={`/organizer/create?edit=${event.id}`}>
                                                    <button className="p-2 hover:bg-white/10 rounded-lg text-blue-400 hover:bg-blue-400/10 transition-colors" title="Edit">
                                                        <Edit size={16} />
                                                    </button>
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(event.id)}
                                                    className="p-2 hover:bg-white/10 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {filteredEvents.length === 0 && (
                    <div className="p-12 text-center">
                        <p className="text-cream-200/50">No events found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Events;
