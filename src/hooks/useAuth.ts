import { useState, useEffect } from 'react';

interface User {
  email: string;
  name: string;
  role: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing token
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (email: string, password: string): boolean => {
    // Dummy credentials check
    if (email === 'admin@college.edu' && password === 'Admin@123') {
      const userData: User = {
        email,
        name: 'Dr. Admin',
        role: 'Faculty'
      };
      
      // Mock JWT token
      const mockToken = btoa(JSON.stringify({ email, exp: Date.now() + 86400000 }));
      
      localStorage.setItem('authToken', mockToken);
      localStorage.setItem('userData', JSON.stringify(userData));
      setUser(userData);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
  };

  return { user, loading, login, logout, isAuthenticated: !!user };
};
