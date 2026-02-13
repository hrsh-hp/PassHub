/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { USERS } from '../constants';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check localStorage for persisted session
        const storedUser = localStorage.getItem('velvetpass_user');
        if (storedUser) {
            // eslint-disable-next-line
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Check against mock users
        const validUser = Object.values(USERS).find(
            (u) => u.email === email && u.password === password
        );

        if (validUser) {
            // eslint-disable-next-line no-unused-vars
            const { password, ...userWithoutPassword } = validUser;
            setUser(userWithoutPassword);
            localStorage.setItem('velvetpass_user', JSON.stringify(userWithoutPassword));
            return { success: true };
        } else {
            return { success: false, error: 'Invalid email or password' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('velvetpass_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
