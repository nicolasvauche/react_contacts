import ContactForm from '../components/organisms/ContactForm';
import ContactTable from '../components/organisms/ContactTable';
import type { Contact } from '../types/Contact';

type HomepageProps = {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
};

type ContactFormData = Omit<Contact, 'id'>;

function Homepage({ contacts, setContacts }: HomepageProps) {
  const handleCreate = (data: ContactFormData) => {
    const contact: Contact = {
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : Date.now().toString(),
      ...data,
    };

    setContacts(prev => [...prev, contact]);
  };

  const handleDelete = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-3">
        Mon carnet d'adresses
      </h1>

      <ContactForm submitLabel="Ajouter" onSubmit={handleCreate} />

      <ContactTable contacts={contacts} onDelete={handleDelete} />
    </>
  );
}

export default Homepage;
