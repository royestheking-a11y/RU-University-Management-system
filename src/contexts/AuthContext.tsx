import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, User } from '../services/mockData';

interface AuthContextType {
  user: User | null;
  login: (userId: string) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial load
    const currentUser = db.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = (userId: string) => {
    setLoading(true);
    // Simulate a brief network delay for realism and to allow UI to transition
    setTimeout(() => {
      db.setCurrentUser(userId); // Updates localStorage
      const updatedUser = db.getCurrentUser();
      setUser(updatedUser);
      setLoading(false);
    }, 300);
  };

  const logout = () => {
    localStorage.removeItem('current_user_id');
    setUser(null);
  };

  if (loading) {
    // A nice loading screen instead of black/white void
    return (
      <div className="h-screen w-screen bg-[#030213] flex items-center justify-center flex-col gap-4">
        <div className="h-12 w-12 bg-[#800000] rounded-xl flex items-center justify-center animate-bounce">
          <span className="text-white font-bold text-xl">R</span>
        </div>
        <p className="text-white/50 text-sm animate-pulse">Loading RizQara UMS...</p>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
