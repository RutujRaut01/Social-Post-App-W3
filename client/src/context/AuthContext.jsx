import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Set base URL for axios
    // Use environment variable if available, otherwise default to localhost (for local dev without .env)
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    axios.defaults.baseURL = apiUrl;

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const res = await axios.post('/auth/login', { email, password });
            const userData = res.data; // { message, userId, username }
            // For simple "basic" auth, we'll store the object. Current backend sends { userId, username }
            const sessionUser = { userId: userData.userId, username: userData.username };
            setUser(sessionUser);
            localStorage.setItem('user', JSON.stringify(sessionUser));
            return { success: true };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const signup = async (username, email, password) => {
        try {
            const res = await axios.post('/auth/signup', { username, email, password });
            // Auto login after signup? Or just redirect to login. Let's just return success.
            return { success: true };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Signup failed' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    const value = {
        user,
        login,
        signup,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
