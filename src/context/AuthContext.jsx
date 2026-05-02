import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState({
        name: "Disha Patani",
        role: "admin",
        avatar: "https://cf-img-a-in.tosshub.com/sites/visualstory/wp/2025/06/Disha-Patani-8ITG-1749797629657.jpg?size=*:900",
        location: "Sohna, Haryana"
    });

    const switchRole = (role) => {
        setCurrentUser(prev => ({ ...prev, role }));
    };

    const isAdmin = currentUser.role === 'admin';

    return (
        <AuthContext.Provider value={{ currentUser, switchRole, isAdmin }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);