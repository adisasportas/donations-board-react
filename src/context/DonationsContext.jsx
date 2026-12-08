import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'donations';
const DonationsContext = createContext(null);

function loadDonations() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function DonationsProvider({ children }) {
  const [donations, setDonations] = useState(loadDonations);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(donations));
  }, [donations]);

  const addDonation = (donation) =>
    setDonations((prev) => [
      {
        ...donation,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: Date.now(),
      },
      ...prev,
    ]);

  const removeDonation = (id) => setDonations((prev) => prev.filter((d) => d.id !== id));

  return (
    <DonationsContext.Provider value={{ donations, addDonation, removeDonation }}>
      {children}
    </DonationsContext.Provider>
  );
}

export function useDonations() {
  const context = useContext(DonationsContext);
  if (!context) throw new Error('useDonations must be used inside <DonationsProvider>');
  return context;
}
