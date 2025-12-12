import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import ContactForm from '../../components/ContactForm';
import type { Contact } from '../../types/Contact';

type EditpageProps = {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
};

type FormInput = Omit<Contact, 'id'>;

const Editpage = ({ contacts, setContacts }: EditpageProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const contact = useMemo(
    () => contacts.find((c) => c.id === id),
    [contacts, id]
  );

  if (!id || !contact) {
    return (
      <p className="p-6 text-center text-red-600">
        Contact introuvable.
      </p>
    );
  }

  const handleUpdate = (data: FormInput) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...data } : c))
    );
    navigate('/');
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-3">Modifier un contact</h1>
      <ContactForm
        defaultValues={contact}
        submitLabel="Enregistrer"
        onSubmit={handleUpdate}
      />
    </>
  );
};

export default Editpage;
