import React, { useState } from 'react';
import { Send, Download, Copy, Check } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useToast } from '../../context/ToastContext';
import { EVENTS } from '../../constants';

const B2B = () => {
    const { addToast } = useToast();
    const [selectedEventId, setSelectedEventId] = useState(EVENTS[0]?.id || '');
    const [quantity, setQuantity] = useState(10);
    const [buyerEmail, setBuyerEmail] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [generatedLink, setGeneratedLink] = useState('');

    const handleGenerate = () => {
        if (!buyerEmail || !companyName) {
            addToast('Please fill in all buyer details', 'error');
            return;
        }

        // Simulate link generation
        const mockLink = `https://velvetpass.com/claim/b2b/${Math.random().toString(36).substr(2, 9)}`;
        setGeneratedLink(mockLink);
        addToast('Invoice and Ticket Link generated!', 'success');
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedLink);
        addToast('Link copied to clipboard', 'success');
    };

    const selectedEvent = EVENTS.find(e => e.id === Number(selectedEventId));

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-bold">B2B Distribution</h1>
                    <p className="text-cream-200/60">Manage bulk ticket orders and corporate partners.</p>
                </div>
                <Button variant="outline" icon={Download}>Export Report</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Form */}
                <div className="bg-dark-900 border border-white/5 rounded-xl p-6 space-y-6">
                    <h3 className="text-xl font-bold mb-4">New Bulk Order</h3>

                    <div>
                        <label className="block text-sm font-medium text-cream-200 mb-2">Select Event</label>
                        <select
                            value={selectedEventId}
                            onChange={(e) => setSelectedEventId(Number(e.target.value))}
                            className="w-full bg-dark-950 border border-white/10 rounded-lg px-4 py-3 text-cream-100 focus:outline-none focus:border-gold-400/50"
                        >
                            {EVENTS.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
                        </select>
                    </div>

                    <Input
                        label="Quantity"
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                    />

                    <Input
                        label="Company Name"
                        placeholder="e.g. Acme Corp"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                    />

                    <Input
                        label="Point of Contact Email"
                        type="email"
                        placeholder="admin@company.com"
                        value={buyerEmail}
                        onChange={(e) => setBuyerEmail(e.target.value)}
                    />

                    <div className="pt-4">
                        <Button
                            variant="primary"
                            className="w-full"
                            onClick={handleGenerate}
                            icon={Send}
                        >
                            Generate Invoice & Link
                        </Button>
                    </div>
                </div>

                {/* Preview / Result */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-gold-600/10 to-maroon-900/20 border border-gold-500/20 rounded-xl p-6">
                        <h3 className="text-lg font-bold mb-4 text-gold-400">Order Summary</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-cream-200/60">Event</span>
                                <span className="font-medium text-right text-cream-100">{selectedEvent?.title}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-cream-200/60">Quantity</span>
                                <span className="text-cream-100">{quantity} Tickets</span>
                            </div>
                            <div className="flex justify-between pt-3 border-t border-white/5">
                                <span className="text-cream-200/60">Estimated Total</span>
                                <span className="font-bold text-lg text-gold-400">${(quantity * 150).toLocaleString()}</span>
                                {/* Mock price calculation */}
                            </div>
                        </div>
                    </div>

                    {generatedLink && (
                        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 animate-in fade-in slide-in-from-bottom-4">
                            <div className="flex items-center gap-3 mb-4 text-green-400">
                                <Check size={20} />
                                <span className="font-bold">Order Generated Successfully</span>
                            </div>

                            <label className="text-xs text-cream-200/60 mb-1 block">Claim Link</label>
                            <div className="flex gap-2">
                                <input
                                    readOnly
                                    value={generatedLink}
                                    className="flex-1 bg-dark-950 border border-white/10 rounded px-3 py-2 text-sm text-cream-200"
                                />
                                <button
                                    onClick={copyToClipboard}
                                    className="p-2 bg-white/5 hover:bg-white/10 rounded border border-white/5 transition-colors text-cream-100"
                                >
                                    <Copy size={18} />
                                </button>
                            </div>
                            <p className="text-xs text-cream-200/40 mt-3">An email has also been sent to {buyerEmail}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default B2B;
