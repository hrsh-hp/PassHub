import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { DollarSign, Ticket, Users, TrendingUp, Calendar, ArrowRight, MoreHorizontal } from 'lucide-react';
import { EVENTS } from '../../constants';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

// eslint-disable-next-line no-unused-vars
const StatCard = ({ title, value, icon: Icon, trend, color, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-dark-900 border border-white/5 rounded-xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors"
    >
        <div className={`absolute -right-4 -top-4 p-4 opacity-5 group-hover:opacity-10 transition-opacity ${color} rounded-full`}>
            <Icon size={100} />
        </div>

        <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-lg bg-white/5 ${color.replace('text-', 'text-')}`}>
                    <Icon size={20} className={color.replace('bg-', 'text-').split(' ')[0]} />
                </div>
                <span className="text-cream-200/60 text-sm font-medium">{title}</span>
            </div>

            <div className="flex items-end gap-3">
                <h3 className="text-2xl lg:text-3xl font-bold font-heading text-cream-50">{value}</h3>
                <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 flex items-center gap-1 mb-1">
                    <TrendingUp size={10} /> {trend}
                </span>
            </div>
        </div>
    </motion.div>
);

const Dashboard = () => {
    // Mock calculations
    const totalEvents = EVENTS.length;
    const totalRevenue = EVENTS.reduce((acc, event) => {
        return acc + event.ticketTypes.reduce((tAcc, t) => tAcc + (t.price * (100 - t.available)), 0);
    }, 0);
    const ticketsSold = EVENTS.reduce((acc, event) => {
        return acc + event.ticketTypes.reduce((tAcc, t) => tAcc + (100 - t.available), 0);
    }, 0);

    // Mock recent activity
    const recentActivity = [
        { id: 1, user: "Sarah J.", action: "purchased 2 VIP tickets", event: "Midnight Masquerade", time: "2 mins ago", amount: "+$350" },
        { id: 2, user: "Mike T.", action: "purchased 1 GA ticket", event: "Neon Nights", time: "15 mins ago", amount: "+$45" },
        { id: 3, user: "Alex R.", action: "registered for", event: "Art Gala", time: "1 hour ago", amount: "Free" },
        { id: 4, user: "Emily W.", action: "purchased 4 Group tickets", event: "Jazz in the Park", time: "3 hours ago", amount: "+$200" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold mb-1">Dashboard</h1>
                    <p className="text-cream-200/60">Welcome back, here's what's happening today.</p>
                </div>
                <div className="flex gap-3">
                    <Link to="/organizer/create">
                        <Button variant="primary" size="sm">Create Event</Button>
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`$${totalRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    trend="+12.5%"
                    color="text-gold-400"
                    delay={0}
                />
                <StatCard
                    title="Tickets Sold"
                    value={ticketsSold}
                    icon={Ticket}
                    trend="+8.2%"
                    color="text-maroon-400"
                    delay={0.1}
                />
                <StatCard
                    title="Active Events"
                    value={totalEvents}
                    icon={Calendar}
                    trend="+2"
                    color="text-blue-400"
                    delay={0.2}
                />
                <StatCard
                    title="Total Attendees"
                    value={(ticketsSold * 1.2).toFixed(0)} // Mocking attendees > sold (guests etc)
                    icon={Users}
                    trend="+15.4%"
                    color="text-purple-400"
                    delay={0.3}
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column (Charts/Tables) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Revenue Chart Mock */}
                    <div className="bg-dark-900 border border-white/5 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold">Revenue Overview</h3>
                            <select className="bg-white/5 border border-white/10 rounded-lg text-xs px-2 py-1 text-cream-200 focus:outline-none">
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                                <option>This Year</option>
                            </select>
                        </div>

                        {/* CSS/SVG Bar Chart Mock */}
                        <div className="h-64 flex items-end justify-between gap-2 md:gap-4 px-2">
                            {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                    <div className="w-full bg-white/5 rounded-t-lg relative h-full flex items-end overflow-hidden">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            transition={{ duration: 1, delay: i * 0.1 }}
                                            className="w-full bg-gradient-to-t from-gold-600 to-gold-400 opacity-60 group-hover:opacity-100 transition-opacity rounded-t-lg hover:shadow-[0_0_15px_rgba(234,179,8,0.3)]"
                                        />
                                    </div>
                                    <span className="text-xs text-cream-200/40">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Top Events */}
                    <div className="bg-dark-900 border border-white/5 rounded-xl overflow-hidden">
                        <div className="p-6 border-b border-white/5 flex justify-between items-center">
                            <h3 className="text-lg font-bold">Top Performing Events</h3>
                            <Link to="/organizer/events" className="text-xs text-gold-400 hover:text-gold-300">View All</Link>
                        </div>
                        <div className="divide-y divide-white/5">
                            {EVENTS.slice(0, 3).map((event) => {
                                const sold = event.ticketTypes.reduce((acc, t) => acc + (100 - t.available), 0);
                                const total = event.ticketTypes.length * 100;
                                const percent = Math.round((sold / total) * 100);

                                return (
                                    <div key={event.id} className="p-4 hover:bg-white/5 transition-colors flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                            <img src={event.image} alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-medium truncate text-cream-100">{event.title}</h4>
                                            <p className="text-xs text-cream-200/50">{new Date(event.date).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right min-w-[100px]">
                                            <p className="font-bold text-cream-100">{sold} Sold</p>
                                            <div className="w-full bg-dark-950 h-1.5 rounded-full mt-1.5 overflow-hidden">
                                                <div
                                                    className="bg-green-400 h-full rounded-full"
                                                    style={{ width: `${percent}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Right Column (Activity/Quick Actions) */}
                <div className="space-y-8">
                    {/* Recent Activity */}
                    <div className="bg-dark-900 border border-white/5 rounded-xl p-6">
                        <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
                        <div className="space-y-6">
                            {recentActivity.map((activity, i) => (
                                <div key={i} className="flex gap-4 relative">
                                    {i !== recentActivity.length - 1 && (
                                        <div className="absolute left-[19px] top-8 bottom-[-24px] w-[1px] bg-white/10" />
                                    )}
                                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex-shrink-0 flex items-center justify-center text-xs font-bold text-gold-400">
                                        {activity.user.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-cream-100">
                                            <span className="font-bold">{activity.user}</span> {activity.action} <span className="text-gold-400">{activity.event}</span>
                                        </p>
                                        <p className="text-xs text-cream-200/40 mt-1">{activity.time}</p>
                                    </div>
                                    {activity.amount !== 'Free' && (
                                        <div className="text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded h-fit">
                                            {activity.amount}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                        <Button variant="outline" className="w-full mt-6 text-xs">View All Activity</Button>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-gradient-to-br from-gold-600/20 to-maroon-900/40 border border-gold-500/20 rounded-xl p-6">
                        <h3 className="text-lg font-bold mb-2">Pro Tips</h3>
                        <p className="text-sm text-cream-200/70 mb-4">Boost your ticket sales by enabling split payments for group bookings.</p>
                        <Link to="/organizer/settings">
                            <Button variant="ghost" className="text-gold-400 hover:text-gold-300 p-0 h-auto hover:bg-transparent justify-start">
                                Configure Settings <ArrowRight size={16} className="ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
