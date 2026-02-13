import React from 'react';
import { motion } from 'framer-motion';

const Input = ({
    label,
    error,
    icon: Icon,
    className = '',
    containerClassName = '',
    ...props
}) => {
    return (
        <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
            {label && (
                <label className="text-sm font-medium text-cream-200/80 ml-1">
                    {label}
                </label>
            )}

            <div className="relative group">
                {Icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cream-200/50 group-focus-within:text-gold-400 transition-colors">
                        <Icon size={18} />
                    </div>
                )}

                <motion.input
                    initial={false}
                    whileFocus={{ scale: 1.01 }}
                    className={`
            w-full bg-dark-900/50 border border-white/10 rounded-lg 
            ${Icon ? 'pl-10' : 'px-4'} pr-4 py-2.5
            text-cream-100 placeholder:text-cream-200/30
            focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/20
            transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20' : ''}
            ${className}
          `}
                    {...props}
                />
            </div>

            {error && (
                <motion.span
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-400 ml-1"
                >
                    {error}
                </motion.span>
            )}
        </div>
    );
};

export default Input;
