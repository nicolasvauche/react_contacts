import type { Contact } from '../../types/Contact';
import ContactRow from '../molecules/ContactRow';
import EmptyState from '../atoms/EmptyState';

type ContactTableProps = {
  contacts: Contact[];
  onDelete: (id: string) => void;
};

function ContactTable({ contacts, onDelete }: ContactTableProps) {
  if (!contacts.length) {
    return (
      <EmptyState>
        Aucun contact pour l’instant. Ajoutez quelqu’un à l'aide du formulaire juste au-dessus.
      </EmptyState>
    );
    }

  return (
    <div className="p-4">
      <table className="w-full border border-gray-300 rounded-md overflow-hidden text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Prénom</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Nom</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Téléphone</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Email</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Anniversaire</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-300">
          {contacts.map(contact => (
            <ContactRow key={contact.id} contact={contact} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContactTable;
