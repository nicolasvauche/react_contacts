import { useLocalStorageState } from '../hooks/useLocalStorageState';
import type { Contact } from '../types/Contact';
import Router from './router';
import "./App.css";

function App() {
  const [contacts, setContacts] = useLocalStorageState<Contact[]>('contacts', []);

  return <Router contacts={contacts} setContacts={setContacts} />;
}

export default App;
