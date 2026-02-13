import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Calendar, MapPin, Image as ImageIcon, Check, Plus, Trash2, Save, X } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useToast } from '../../context/ToastContext';
import { EVENTS, CATEGORIES } from '../../constants';

const CreateEvent = () => {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [searchParams] = useSearchParams();
    const isEditMode = searchParams.get('edit');
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    // Initial State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Music',
        venueName: '',
        location: '', // Address
        mapsLink: '',
        dateType: 'single', // 'single' | 'multiple'
        dates: [{ date: '', time: '' }],
        bannerDesktop: '',
        bannerMobile: '',
        ticketTypes: [
            { id: 1, name: 'General Admission', price: 0, quantity: 100 }
        ],
        offers: {
            coupons: [], // { code, discount, type: 'percent'|'fixed' }
            enableBulkDiscount: false,
            bulkThreshold: 5,
            bulkDiscount: 10,
            promotionalText: ''
        },
        settings: {
            allowTransfers: true,
            allowSplit: false,
            allowDistribution: false
        }
    });

    // Populate data if edit mode
    useEffect(() => {
        if (isEditMode) {
            const event = EVENTS.find(e => e.id === Number(isEditMode));
            if (event) {
                // eslint-disable-next-line
                setFormData({
                    title: event.title,
                    description: event.description,
                    category: event.category,
                    venueName: event.venueName || '',
                    location: event.location,
                    mapsLink: event.mapsLink || '',
                    dateType: 'single',
                    dates: [{ date: event.date.split('T')[0], time: '19:00' }],
                    bannerDesktop: event.image,
                    bannerMobile: event.image,
                    ticketTypes: event.ticketTypes.map(t => ({ ...t, quantity: 100 })),
                    offers: {
                        coupons: [],
                        enableBulkDiscount: false,
                        bulkThreshold: 5,
                        bulkDiscount: 10,
                        promotionalText: ''
                    },
                    settings: {
                        allowTransfers: true,
                        allowSplit: false,
                        allowDistribution: false
                    }
                });
            }
        }
    }, [isEditMode]);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleTicketChange = (index, field, value) => {
        const newTickets = [...formData.ticketTypes];
        newTickets[index][field] = value;
        setFormData(prev => ({ ...prev, ticketTypes: newTickets }));
    };

    const addTicketType = () => {
        setFormData(prev => ({
            ...prev,
            ticketTypes: [...prev.ticketTypes, { id: Date.now(), name: '', price: 0, quantity: 0 }]
        }));
    };

    const removeTicketType = (index) => {
        if (formData.ticketTypes.length > 1) {
            const newTickets = formData.ticketTypes.filter((_, i) => i !== index);
            setFormData(prev => ({ ...prev, ticketTypes: newTickets }));
        }
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        addToast(isEditMode ? 'Event updated successfully!' : 'Event created successfully!', 'success');
        window.location.href = '/organizer/events';
    };

    const steps = [
        { id: 1, title: "Basic Info" },
        { id: 2, title: "Tickets" },
        { id: 3, title: "Offers" },
        { id: 4, title: "Permissions" },
        { id: 5, title: "Review" }
    ];

    // Helper for dates
    const handleDateChange = (index, field, value) => {
        const newDates = [...formData.dates];
        newDates[index][field] = value;
        setFormData(prev => ({ ...prev, dates: newDates }));
    };

    const addDate = () => setFormData(prev => ({ ...prev, dates: [...prev.dates, { date: '', time: '' }] }));
    const removeDate = (index) => setFormData(prev => ({ ...prev, dates: prev.dates.filter((_, i) => i !== index) }));

    // Helpers for Offers & Settings
    const handleOfferChange = (field, value) => {
        setFormData(prev => ({ ...prev, offers: { ...prev.offers, [field]: value } }));
    };

    const handleSettingsChange = (field, value) => {
        setFormData(prev => ({ ...prev, settings: { ...prev.settings, [field]: value } }));
    };

    const addCoupon = () => {
        setFormData(prev => ({
            ...prev,
            offers: {
                ...prev.offers,
                coupons: [...prev.offers.coupons, { code: '', discount: 10, type: 'percent' }]
            }
        }));
    };

    const removeCoupon = (index) => {
        setFormData(prev => ({
            ...prev,
            offers: {
                ...prev.offers,
                coupons: prev.offers.coupons.filter((_, i) => i !== index)
            }
        }));
    };

    const handleCouponChange = (index, field, value) => {
        const newCoupons = [...formData.offers.coupons];
        newCoupons[index][field] = value;
        setFormData(prev => ({
            ...prev,
            offers: { ...prev.offers, coupons: newCoupons }
        }));
    };

    return (
        <div className="max-w-4xl mx-auto">
            {/* Steps Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-white/10 -z-10" />
                    {steps.map((s) => (
                        <div key={s.id} className="flex flex-col items-center gap-2 bg-dark-950 px-4">
                            <div className={`
                                w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors border-2
                                ${step >= s.id ? 'bg-gold-400 border-gold-400 text-maroon-950' : 'bg-dark-900 border-white/10 text-cream-200/50'}
                            `}>
                                {step > s.id ? <Check size={16} /> : s.id}
                            </div>
                            <span className={`text-xs font-medium ${step >= s.id ? 'text-gold-400' : 'text-cream-200/50'}`}>
                                {s.title}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-dark-900 border border-white/5 rounded-xl p-8 mb-8 shadow-2xl">
                <AnimatePresence mode="wait">
                    {/* STEP 1: Basic Info */}
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-2xl font-heading font-bold mb-6">Event Details</h2>

                            <Input
                                label="Event Title"
                                placeholder="e.g. Midnight Jazz Gala"
                                value={formData.title}
                                onChange={(e) => handleInputChange('title', e.target.value)}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-cream-200 mb-2">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => handleInputChange('category', e.target.value)}
                                        className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-cream-100 focus:outline-none focus:border-gold-400/50"
                                    >
                                        {CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                    </select>
                                </div>
                                <Input
                                    label="Venue Name"
                                    placeholder="e.g. Grand Hotel Ballroom"
                                    value={formData.venueName}
                                    onChange={(e) => handleInputChange('venueName', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Location Address"
                                    icon={MapPin}
                                    placeholder="e.g. 123 Main St, New York, NY"
                                    value={formData.location}
                                    onChange={(e) => handleInputChange('location', e.target.value)}
                                />
                                <Input
                                    label="Google Maps Link"
                                    placeholder="https://maps.google.com/..."
                                    value={formData.mapsLink}
                                    onChange={(e) => handleInputChange('mapsLink', e.target.value)}
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="block text-sm font-medium text-cream-200">Event Date(s)</label>
                                <div className="flex gap-4 mb-2">
                                    <button
                                        onClick={() => handleInputChange('dateType', 'single')}
                                        className={`px-4 py-2 rounded-lg text-sm border ${formData.dateType === 'single' ? 'bg-gold-400 text-maroon-950 border-gold-400 font-bold' : 'bg-dark-950 border-white/10 text-cream-200'}`}
                                    >
                                        Single Date
                                    </button>
                                    <button
                                        onClick={() => handleInputChange('dateType', 'multiple')}
                                        className={`px-4 py-2 rounded-lg text-sm border ${formData.dateType === 'multiple' ? 'bg-gold-400 text-maroon-950 border-gold-400 font-bold' : 'bg-dark-950 border-white/10 text-cream-200'}`}
                                    >
                                        Multiple Dates
                                    </button>
                                </div>

                                {formData.dates.map((date, index) => (
                                    <div key={index} className="flex gap-4 items-end">
                                        <div className="flex-1">
                                            <Input
                                                type="date"
                                                value={date.date}
                                                onChange={(e) => handleDateChange(index, 'date', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <Input
                                                type="time"
                                                value={date.time}
                                                onChange={(e) => handleDateChange(index, 'time', e.target.value)}
                                            />
                                        </div>
                                        {formData.dateType === 'multiple' && (
                                            <button
                                                onClick={() => removeDate(index)}
                                                className="p-3 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors mb-[2px]"
                                                disabled={formData.dates.length === 1}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </div>
                                ))}

                                {formData.dateType === 'multiple' && (
                                    <Button variant="outline" size="sm" icon={Plus} onClick={addDate}>
                                        Add Another Date
                                    </Button>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-cream-200 mb-2">Description</label>
                                <textarea
                                    className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 text-cream-100 focus:outline-none focus:border-gold-400/50 min-h-[150px]"
                                    placeholder="Tell people what makes your event special..."
                                    value={formData.description}
                                    onChange={(e) => handleInputChange('description', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Desktop Banner URL (1920x1080)"
                                    icon={ImageIcon}
                                    placeholder="https://..."
                                    value={formData.bannerDesktop}
                                    onChange={(e) => handleInputChange('bannerDesktop', e.target.value)}
                                />
                                <Input
                                    label="Mobile Banner URL (1080x1920)"
                                    icon={ImageIcon}
                                    placeholder="https://..."
                                    value={formData.bannerMobile}
                                    onChange={(e) => handleInputChange('bannerMobile', e.target.value)}
                                />
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 2: Tickets */}
                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-heading font-bold">Ticket Configuration</h2>
                                <Button variant="outline" size="sm" icon={Plus} onClick={addTicketType}>Add Ticket Type</Button>
                            </div>

                            <div className="bg-white/5 p-4 rounded-xl border border-white/5 mb-6 flex justify-between items-center">
                                <span className="text-sm text-cream-200">Total Capacity</span>
                                <span className="text-xl font-bold text-gold-400">
                                    {formData.ticketTypes.reduce((acc, t) => acc + (parseInt(t.quantity) || 0), 0)} Tickets
                                </span>
                            </div>

                            <div className="space-y-4">
                                {formData.ticketTypes.map((ticket, index) => (
                                    <div key={ticket.id} className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col md:flex-row gap-4 items-end">
                                        <div className="flex-1 w-full">
                                            <label className="text-xs text-cream-200/60 mb-1 block">Ticket Name</label>
                                            <input
                                                type="text"
                                                value={ticket.name}
                                                onChange={(e) => handleTicketChange(index, 'name', e.target.value)}
                                                className="w-full bg-dark-950 border border-white/10 rounded px-3 py-2 text-sm focus:border-gold-400/50 outline-none"
                                                placeholder="e.g. VIP Access"
                                            />
                                        </div>
                                        <div className="w-32">
                                            <label className="text-xs text-cream-200/60 mb-1 block">Price ($)</label>
                                            <input
                                                type="number"
                                                value={ticket.price}
                                                onChange={(e) => handleTicketChange(index, 'price', Number(e.target.value))}
                                                className="w-full bg-dark-950 border border-white/10 rounded px-3 py-2 text-sm focus:border-gold-400/50 outline-none"
                                            />
                                        </div>
                                        <div className="w-32">
                                            <label className="text-xs text-cream-200/60 mb-1 block">Quantity</label>
                                            <input
                                                type="number"
                                                value={ticket.quantity}
                                                onChange={(e) => handleTicketChange(index, 'quantity', Number(e.target.value))}
                                                className="w-full bg-dark-950 border border-white/10 rounded px-3 py-2 text-sm focus:border-gold-400/50 outline-none"
                                            />
                                        </div>
                                        <button
                                            onClick={() => removeTicketType(index)}
                                            className="p-2 text-red-400 hover:bg-red-400/10 rounded transition-colors mb-[2px]"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 3: Offers */}
                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-2xl font-heading font-bold mb-6">Offers & Discounts</h2>

                            <div className="mb-8">
                                <div className="flex justify-between items-center mb-4">
                                    <label className="text-lg font-bold">Coupon Codes</label>
                                    <Button variant="outline" size="sm" icon={Plus} onClick={addCoupon}>Add Coupon</Button>
                                </div>
                                <div className="space-y-3">
                                    {formData.offers.coupons.map((coupon, index) => (
                                        <div key={index} className="flex gap-4 items-end">
                                            <div className="flex-1">
                                                <Input
                                                    label="Code"
                                                    value={coupon.code}
                                                    onChange={(e) => handleCouponChange(index, 'code', e.target.value.toUpperCase())}
                                                    placeholder="SUMMER25"
                                                    className="uppercase"
                                                />
                                            </div>
                                            <div className="w-32">
                                                <Input
                                                    label="Discount"
                                                    type="number"
                                                    value={coupon.discount}
                                                    onChange={(e) => handleCouponChange(index, 'discount', Number(e.target.value))}
                                                />
                                            </div>
                                            <div className="w-32">
                                                <label className="block text-sm font-medium text-cream-200 mb-2 invisible">Type</label>
                                                <select
                                                    value={coupon.type}
                                                    onChange={(e) => handleCouponChange(index, 'type', e.target.value)}
                                                    className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-cream-100 focus:outline-none focus:border-gold-400/50 h-[46px]"
                                                >
                                                    <option value="percent">% Off</option>
                                                    <option value="fixed">$ Off</option>
                                                </select>
                                            </div>
                                            <button
                                                onClick={() => removeCoupon(index)}
                                                className="p-3 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors mb-[2px]"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                    {formData.offers.coupons.length === 0 && (
                                        <div className="text-center py-8 border border-dashed border-white/10 rounded-xl text-cream-200/40">
                                            No active coupons. Create one to boost sales.
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="bg-dark-950 p-6 rounded-xl border border-white/5 mb-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <h4 className="font-bold">Bulk Purchase Discount</h4>
                                        <p className="text-xs text-cream-200/60">Automatically apply discount for large orders</p>
                                    </div>
                                    <div
                                        className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${formData.offers.enableBulkDiscount ? 'bg-gold-400' : 'bg-white/10'}`}
                                        onClick={() => handleOfferChange('enableBulkDiscount', !formData.offers.enableBulkDiscount)}
                                    >
                                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${formData.offers.enableBulkDiscount ? 'translate-x-6' : ''}`} />
                                    </div>
                                </div>

                                {formData.offers.enableBulkDiscount && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Min. Tickets"
                                            type="number"
                                            value={formData.offers.bulkThreshold}
                                            onChange={(e) => handleOfferChange('bulkThreshold', Number(e.target.value))}
                                        />
                                        <Input
                                            label="Discount (%)"
                                            type="number"
                                            value={formData.offers.bulkDiscount}
                                            onChange={(e) => handleOfferChange('bulkDiscount', Number(e.target.value))}
                                        />
                                    </div>
                                )}
                            </div>

                            <Input
                                label="Promotional Offers Text"
                                placeholder="e.g. Buy 2 Get 1 Free on VIP tickets!"
                                value={formData.offers.promotionalText}
                                onChange={(e) => handleOfferChange('promotionalText', e.target.value)}
                            />
                        </motion.div>
                    )}

                    {/* STEP 4: Permissions */}
                    {step === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-2xl font-heading font-bold mb-6">Event Permissions</h2>
                            <div className="space-y-4">
                                {[
                                    { id: 'allowTransfers', label: 'Allow Ticket Transfers', desc: 'Attendees can transfer tickets to others' },
                                    { id: 'allowSplit', label: 'Enable Split & Share', desc: 'Allow group payments and bill splitting' },
                                    { id: 'allowDistribution', label: 'Allow Organizer Distribution', desc: 'Enable B2B and manual ticket distribution' }
                                ].map((setting) => (
                                    <div key={setting.id} className="bg-dark-950 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                                        <div>
                                            <h4 className="font-medium text-cream-100">{setting.label}</h4>
                                            <p className="text-xs text-cream-200/50">{setting.desc}</p>
                                        </div>
                                        <div
                                            className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${formData.settings[setting.id] ? 'bg-gold-400' : 'bg-white/10'}`}
                                            onClick={() => handleSettingsChange(setting.id, !formData.settings[setting.id])}
                                        >
                                            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${formData.settings[setting.id] ? 'translate-x-6' : ''}`} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 5: Review */}
                    {step === 5 && (
                        <motion.div
                            key="step5"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-2xl font-heading font-bold mb-6">Review & Publish</h2>

                            <div className="bg-white/5 rounded-xl p-6 border border-white/5 flex flex-col md:flex-row gap-6">
                                <div className="w-full md:w-1/3 rounded-lg overflow-hidden bg-black aspect-video relative">
                                    {formData.bannerDesktop || formData.image ? (
                                        <img src={formData.bannerDesktop || formData.image} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-cream-200/20">No Image</div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold mb-2">{formData.title || 'Untitled Event'}</h3>
                                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-gold-400 mb-4 text-sm">
                                        <span>{formData.category}</span>
                                        <span>•</span>
                                        <span>{formData.dateType === 'single' ? formData.dates[0].date : `${formData.dates.length} Dates`}</span>
                                    </div>
                                    <p className="text-cream-200/80 mb-4 line-clamp-3">{formData.description || 'No description provided.'}</p>
                                    <div className="flex items-center gap-2 text-sm text-cream-200/60">
                                        <MapPin size={14} /> {formData.venueName ? `${formData.venueName}, ` : ''}{formData.location || 'No location'}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-dark-900 border border-white/5 rounded-xl p-6">
                                    <h4 className="font-bold mb-4">Ticket Configuration</h4>
                                    <ul className="space-y-2">
                                        {formData.ticketTypes.map((t, i) => (
                                            <li key={i} className="flex justify-between text-sm pb-2 border-b border-white/5 last:border-0 last:pb-0">
                                                <span>{t.name}</span>
                                                <span className="text-cream-200/60">{t.quantity} available @ <span className="text-gold-400">${t.price}</span></span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-dark-900 border border-white/5 rounded-xl p-6 space-y-6">
                                    <div>
                                        <h4 className="font-bold mb-4 flex items-center gap-2">
                                            Offers
                                            <span className="text-xs font-normal text-cream-200/50 bg-white/5 px-2 py-0.5 rounded">
                                                {formData.offers.coupons.length} coupons
                                            </span>
                                        </h4>
                                        {formData.offers.enableBulkDiscount && (
                                            <div className="text-sm text-green-400 bg-green-400/10 p-2 rounded mb-2">
                                                Bulk Discount Active: {formData.offers.bulkDiscount}% off {formData.offers.bulkThreshold}+ tix
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <h4 className="font-bold mb-4">Permissions</h4>
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center justify-between">
                                                <span>Transfers</span>
                                                {formData.settings.allowTransfers ? <Check size={14} className="text-green-400" /> : <X size={14} className="text-red-400" />}
                                            </li>
                                            <li className="flex items-center justify-between">
                                                <span>Split & Share</span>
                                                {formData.settings.allowSplit ? <Check size={14} className="text-green-400" /> : <X size={14} className="text-red-400" />}
                                            </li>
                                            <li className="flex items-center justify-between">
                                                <span>Distribute</span>
                                                {formData.settings.allowDistribution ? <Check size={14} className="text-green-400" /> : <X size={14} className="text-red-400" />}
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation Actions */}
            <div className="flex justify-between">
                <Button
                    variant="ghost"
                    onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}
                    disabled={isLoading}
                >
                    {step > 1 ? 'Back' : 'Cancel'}
                </Button>

                <Button
                    variant="primary"
                    onClick={() => step < 5 ? setStep(step + 1) : handleSubmit()}
                    isLoading={isLoading}
                    icon={step === 5 ? Save : ChevronRight}
                >
                    {step === 5 ? (isEditMode ? 'Update Event' : 'Publish Event') : 'Continue'}
                </Button>
            </div>
        </div>
    );
};

export default CreateEvent;
