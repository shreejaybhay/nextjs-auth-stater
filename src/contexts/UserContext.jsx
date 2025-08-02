'use client';

import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { useSession } from 'next-auth/react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const { data: session, status, update: updateSession } = useSession();
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const lastFetchedUserId = useRef(null);
  const isInitialLoad = useRef(true);

  // Fetch user data with smart caching
  const fetchUserData = useCallback(async (showLoading = true, force = false) => {
    if (showLoading) setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        const data = await response.json();
        setUserDetails(data.user);
        return data.user;
      } else {
        setError('Failed to fetch user details');
        return null;
      }
    } catch (err) {
      setError('An error occurred while fetching user details');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update user data
  const updateUserData = async (updatedData) => {
    try {
      const response = await fetch('/api/auth/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (response.ok) {
        const data = await response.json();
        
        // Update local state immediately
        setUserDetails(data.user);

        // Update NextAuth session
        await updateSession({
          name: data.user.name,
          image: data.user.image,
        });

        // Force a refresh trigger to ensure all components update
        setRefreshTrigger(prev => prev + 1);

        return { success: true, user: data.user, message: data.message };
      } else {
        const errorData = await response.json();
        return { success: false, error: errorData.error };
      }
    } catch (err) {
      return { success: false, error: 'Failed to update profile' };
    }
  };

  // Initial fetch when session is available - simplified logic
  useEffect(() => {
    if (status === 'authenticated' && session?.user?.email) {
      // Always fetch on initial load or when user changes
      if (isInitialLoad.current || !userDetails || session.user.email !== lastFetchedUserId.current) {
        fetchUserData(isInitialLoad.current);
        lastFetchedUserId.current = session.user.email;
        isInitialLoad.current = false;
      } else {
        // We have data for this user, just stop loading
        setLoading(false);
      }
    } else if (status === 'unauthenticated') {
      setUserDetails(null);
      setLoading(false);
      lastFetchedUserId.current = null;
      isInitialLoad.current = true;
    }
  }, [status, session?.user?.email, fetchUserData]);

  const value = {
    userDetails,
    loading,
    error,
    session,
    status,
    fetchUserData,
    updateUserData,
    refreshUserData: () => fetchUserData(false, true), // Force refresh
    refreshTrigger, // Add this to force re-renders
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
