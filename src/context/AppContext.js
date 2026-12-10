'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem('sawari_client_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const loginUser = (data) => {
    localStorage.setItem('sawari_client_token', data.token);
    localStorage.setItem('sawari_client_user', JSON.stringify(data));
    setUser(data);
  };

  const logoutUser = () => {
    localStorage.removeItem('sawari_client_token');
    localStorage.removeItem('sawari_client_user');
    setUser(null);
  };

  return (
    <AppContext.Provider value={{ user, loginUser, logoutUser, lang, toggleLang: () => setLang(lang === 'en' ? 'ur' : 'en') }}>
      <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">{children}</div>
    </AppContext.Provider>
  );
}
export const useApp = () => useContext(AppContext);
