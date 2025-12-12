import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import Homepage from './pages/Homepage';
import Editpage from './pages/Editpage';
import type { Contact } from './types/Contact';
import './App.css';

function isContact(value: unknown): value is Contact {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    typeof v.firstName === 'string' &&
    typeof v.lastName === 'string' &&
    (v.phone === undefined || typeof v.phone === 'string') &&
    (v.email === undefined || typeof v.email === 'string') &&
    (v.birthday === undefined || typeof v.birthday === 'string')
  );
}

function isContactArray(value: unknown): value is Contact[] {
  return Array.isArray(value) && value.every(isContact);
}

const LS_KEY = 'contacts';

function App() {
  const [contacts, setContacts] = useState<Contact[]>(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return isContactArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(contacts));
  }, [contacts]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          index
          element={<Homepage contacts={contacts} setContacts={setContacts} />}
        />
        <Route
          path="modifier/:id"
          element={<Editpage contacts={contacts} setContacts={setContacts} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
