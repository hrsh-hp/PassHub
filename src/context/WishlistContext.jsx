/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';
import { useToast } from './ToastContext';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
    const [wishlist, setWishlist] = useState(() => {
        const storedWishlist = localStorage.getItem('velvetpass_wishlist');
        return storedWishlist ? JSON.parse(storedWishlist) : [];
    });
    const { addToast } = useToast();

    const addToWishlist = (eventId) => {
        if (!wishlist.includes(eventId)) {
            const newWishlist = [...wishlist, eventId];
            setWishlist(newWishlist);
            localStorage.setItem('velvetpass_wishlist', JSON.stringify(newWishlist));
            addToast('Event added to wishlist', 'success');
        }
    };

    const removeFromWishlist = (eventId) => {
        const newWishlist = wishlist.filter((id) => id !== eventId);
        setWishlist(newWishlist);
        localStorage.setItem('velvetpass_wishlist', JSON.stringify(newWishlist));
        addToast('Event removed from wishlist', 'info');
    };

    const toggleWishlist = (eventId) => {
        if (wishlist.includes(eventId)) {
            removeFromWishlist(eventId);
        } else {
            addToWishlist(eventId);
        }
    };

    const isInWishlist = (eventId) => wishlist.includes(eventId);

    return (
        <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};
