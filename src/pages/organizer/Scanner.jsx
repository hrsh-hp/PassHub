import React, { useState, useEffect, useRef } from 'react';
import { Camera, X, CheckCircle, AlertCircle } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';

const Scanner = () => {
    const [isScanning, setIsScanning] = useState(false);
    const [result, setResult] = useState(null); // 'valid' | 'invalid' | 'used'
    // eslint-disable-next-line no-unused-vars
    const videoRef = useRef(null);

    // Mock camera handling
    useEffect(() => {
        // eslint-disable-next-line no-unused-vars
        let stream = null;
        if (isScanning) {
            // In a real app we would ask for camera permissions
            // Here we just simulate after a timeout
            const timer = setTimeout(() => {
                const scenarios = ['valid', 'valid', 'invalid', 'used'];
                const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
                setResult(randomScenario);
                setIsScanning(false);
            }, 3000); // 3s "scanning" simulation

            return () => clearTimeout(timer);
        }
    }, [isScanning]);

    const handleReset = () => {
        setResult(null);
        setIsScanning(true);
    };

    return (
        <div className="max-w-md mx-auto min-h-screen py-10 px-4 flex flex-col items-center justify-center">
            <h1 className="text-2xl font-bold mb-8">Ticket Scanner</h1>

            {/* Scanner Viewport */}
            <div className="relative w-full aspect-[3/4] bg-black rounded-3xl overflow-hidden border border-white/10 shadow-2xl mb-8">

                {!result && (
                    <>
                        {/* Camera Scan Animation */}
                        {isScanning ? (
                            <>
                                <div className="absolute inset-0 bg-black/50 overflow-hidden">
                                    <div className="w-full h-full bg-[url('https://media.istockphoto.com/id/1325023953/photo/abstract-dark-background-with-lines.jpg?s=612x612&w=0&k=20&c=6Ihy4D5z_G2j_J0C22g4y1kK20b30M_333w3d23030=')] bg-cover opacity-20" />
                                </div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-gold-400/50 rounded-lg">
                                    <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-gold-400" />
                                    <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-gold-400" />
                                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-gold-400" />
                                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-gold-400" />

                                    {/* Scan Line */}
                                    <motion.div
                                        animate={{ top: ['0%', '100%', '0%'] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                        className="absolute left-0 right-0 h-0.5 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"
                                    />
                                </div>
                                <p className="absolute bottom-8 left-0 right-0 text-center text-sm text-cream-200/60 animate-pulse">
                                    Align QR code within frame
                                </p>
                            </>
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 bg-dark-900">
                                <Camera size={48} className="text-cream-200/20" />
                                <Button onClick={() => setIsScanning(true)} variant="outline">
                                    Start Camera
                                </Button>
                            </div>
                        )}
                    </>
                )}

                {/* Result Views */}
                <AnimatePresence>
                    {result && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-8 text-center
                                ${result === 'valid' ? 'bg-green-500/90' : 'bg-red-500/90'}
                                backdrop-blur-md
                            `}
                        >
                            {result === 'valid' && (
                                <>
                                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg">
                                        <CheckCircle size={40} className="text-green-500" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-white mb-2">Valid Ticket</h2>
                                    <div className="bg-white/10 rounded-xl p-4 w-full backdrop-blur-sm mt-4">
                                        <p className="text-sm text-white/80 uppercase tracking-widest mb-1">VIP ACCESS</p>
                                        <p className="font-bold text-xl text-white">John Doe</p>
                                        <p className="text-xs text-white/60 mt-2">Midnight Masquerade</p>
                                    </div>
                                </>
                            )}

                            {result === 'invalid' && (
                                <>
                                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg">
                                        <X size={40} className="text-red-500" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-white mb-2">Invalid Ticket</h2>
                                    <p className="text-white/80">Ticket not recognized or wrong event.</p>
                                </>
                            )}

                            {result === 'used' && (
                                <>
                                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg">
                                        <AlertCircle size={40} className="text-orange-500" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-white mb-2">Already Used</h2>
                                    <p className="text-white/80">This ticket was scanned at 19:42 PM.</p>
                                </>
                            )}

                            <Button
                                onClick={handleReset}
                                className="mt-8 bg-white text-black hover:bg-cream-100 border-none shadow-xl w-full"
                            >
                                Scan Next
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <p className="text-xs text-cream-200/30 mt-8">Mock Scanner v1.0 • Camera access requires HTTPS</p>

            <div className="mt-4 flex gap-4">
                <Button onClick={() => navigate('/organizer')} variant="outline" size="sm">
                    Back to Dashboard
                </Button>
            </div>
        </div>
    );
};

export default Scanner;
