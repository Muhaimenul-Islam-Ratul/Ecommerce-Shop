import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth } from '../firebase/config';

interface UserProfile {
  id?: string;
  firebaseUid: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  shippingAddress?: {
    street?: string;
    city?: string;
    postalCode?: string;
    country?: string;
    phone?: string;
  };
}

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateShippingAddress: (shippingAddress: UserProfile['shippingAddress']) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if we are running in mock authentication mode
  const useMockAuth = import.meta.env.VITE_USE_MOCK_AUTH === 'true' || 
    (!import.meta.env.VITE_FIREBASE_API_KEY);

  // Sync user with MongoDB backend
  const syncWithBackend = async (firebaseUid: string, email: string, name: string, authToken: string) => {
    try {
      const response = await fetch(`${API_URL}/users/sync`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      }
    } catch (error) {
      console.error('Failed to sync user with backend:', error);
      // Fallback: set mock local profile
      setUser({
        firebaseUid,
        email,
        name,
        role: 'customer'
      });
    }
  };

  useEffect(() => {
    if (useMockAuth) {
      // Mock Auth initialization
      const savedMockUser = localStorage.getItem('mock_user');
      const savedMockToken = localStorage.getItem('mock_token');
      if (savedMockUser && savedMockToken) {
        setUser(JSON.parse(savedMockUser));
        setToken(savedMockToken);
      }
      setLoading(false);
      return;
    }

    // Real Firebase Auth listener
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        try {
          const idToken = await firebaseUser.getIdToken();
          setToken(idToken);
          await syncWithBackend(
            firebaseUser.uid, 
            firebaseUser.email || '', 
            firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Customer', 
            idToken
          );
        } catch (error) {
          console.error('Error fetching token:', error);
        }
      } else {
        setUser(null);
        setToken(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, [useMockAuth]);

  const loginWithEmail = async (email: string, password: string) => {
    setLoading(true);
    try {
      if (useMockAuth) {
        // Mock Login
        const mockUid = 'mock-uid-' + email.split('@')[0];
        const mockTokenValue = 'mock-user-token-' + email.split('@')[0];
        const mockProfile: UserProfile = {
          firebaseUid: mockUid,
          email,
          name: email.split('@')[0].toUpperCase(),
          role: email.includes('admin') ? 'admin' : 'customer'
        };
        localStorage.setItem('mock_user', JSON.stringify(mockProfile));
        localStorage.setItem('mock_token', mockTokenValue);
        setUser(mockProfile);
        setToken(mockTokenValue);
        setLoading(false);
        return;
      }

      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const registerWithEmail = async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      if (useMockAuth) {
        // Mock Register
        const mockUid = 'mock-uid-' + email.split('@')[0];
        const mockTokenValue = 'mock-user-token-' + email.split('@')[0];
        const mockProfile: UserProfile = {
          firebaseUid: mockUid,
          email,
          name,
          role: 'customer'
        };
        localStorage.setItem('mock_user', JSON.stringify(mockProfile));
        localStorage.setItem('mock_token', mockTokenValue);
        setUser(mockProfile);
        setToken(mockTokenValue);
        setLoading(false);
        return;
      }

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      if (userCredential.user) {
        await updateProfile(userCredential.user, { displayName: name });
      }
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      if (useMockAuth) {
        localStorage.removeItem('mock_user');
        localStorage.removeItem('mock_token');
        setUser(null);
        setToken(null);
        setLoading(false);
        return;
      }
      await signOut(auth);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const updateShippingAddress = async (shippingAddress: UserProfile['shippingAddress']) => {
    if (!user || !token) return;

    try {
      const response = await fetch(`${API_URL}/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ shippingAddress })
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        if (useMockAuth) {
          localStorage.setItem('mock_user', JSON.stringify(data.user));
        }
      }
    } catch (error) {
      console.error('Failed to update shipping address:', error);
      // Local fallback
      const updatedUser = { ...user, shippingAddress };
      setUser(updatedUser);
      if (useMockAuth) {
        localStorage.setItem('mock_user', JSON.stringify(updatedUser));
      }
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      loading, 
      loginWithEmail, 
      registerWithEmail, 
      logout,
      updateShippingAddress
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
