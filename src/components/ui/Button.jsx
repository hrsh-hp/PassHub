import React from 'react';
import { motion } from 'framer-motion';

const variants = {
    primary: 'bg-gradient-to-r from-maroon-800 to-maroon-700 text-cream-50 hover:from-maroon-700 hover:to-maroon-600 shadow-lg shadow-maroon-900/50',
    secondary: 'bg-gold-400 text-maroon-950 hover:bg-gold-300 shadow-lg shadow-gold-500/20 font-bold',
    outline: 'border border-gold-400/50 text-gold-400 hover:bg-gold-400/10',
    ghost: 'text-cream-200 hover:text-white hover:bg-white/5',
    danger: 'bg-red-900/50 text-red-200 border border-red-800 hover:bg-red-900/80',
};

const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg',
    icon: 'p-2',
};

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    isLoading = false,
    disabled = false,
    onClick,
    type = 'button',
    icon: Icon,
    ...props
}) => {
    return (
        <motion.button
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            className={`
        relative inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
            onClick={onClick}
            disabled={disabled || isLoading}
            type={type}
            {...props}
        >
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                </div>
            )}

            <span className={`flex items-center gap-2 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
                {Icon && <Icon size={18} />}
                {children}
            </span>
        </motion.button>
    );
};

export default Button;
