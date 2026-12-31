import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext.js';
import { authService } from '../services/authService';
import { getApiErrorMessage } from '../utils/apiError';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState(() =>
    localStorage.getItem('accessToken') ? 'loading' : 'unauthenticated',
  );
  const [error, setError] = useState('');

  const verifySession = useCallback(async () => {
    if (!localStorage.getItem('accessToken')) {
      setUser(null);
      setStatus('unauthenticated');
      setError('');
      return;
    }

    setStatus('loading');
    setError('');
    try {
      const profile = await authService.getProfile();
      setUser(profile);
      setStatus('authenticated');
    } catch (requestError) {
      if (requestError.response?.status === 401) {
        authService.logout();
        setUser(null);
        setStatus('unauthenticated');
        return;
      }
      setError(getApiErrorMessage(requestError, 'Sesi tidak dapat diverifikasi.'));
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    let active = true;
    if (localStorage.getItem('accessToken')) {
      authService.getProfile()
        .then((profile) => {
          if (!active) return;
          setUser(profile);
          setStatus('authenticated');
        })
        .catch((requestError) => {
          if (!active) return;
          if (requestError.response?.status === 401) {
            authService.logout();
            setUser(null);
            setStatus('unauthenticated');
            return;
          }
          setError(getApiErrorMessage(requestError, 'Sesi tidak dapat diverifikasi.'));
          setStatus('error');
        });
    }

    const handleExpiredSession = () => {
      authService.logout();
      setUser(null);
      setStatus('unauthenticated');
      setError('');
    };
    window.addEventListener('auth:expired', handleExpiredSession);
    return () => {
      active = false;
      window.removeEventListener('auth:expired', handleExpiredSession);
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const result = await authService.login(email, password);
    setUser(result.user);
    setStatus('authenticated');
    setError('');
    return result;
  }, []);

  const register = useCallback((payload) => authService.register(payload), []);

  const updateProfile = useCallback(async (payload) => {
    const profile = await authService.updateProfile(payload);
    setUser(profile);
    return profile;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setStatus('unauthenticated');
    setError('');
  }, []);

  const value = useMemo(
    () => ({ user, status, error, login, register, updateProfile, logout, verifySession }),
    [user, status, error, login, register, updateProfile, logout, verifySession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
