import { Link } from 'react-router';
import type { Contact } from '../../types/Contact';
import BirthdayCell from './BirthdayCell';
import ConfirmDeleteButton from './ConfirmDeleteButton';

type ContactRowProps = {
  contact: Contact;
  onDelete: (id: string) => void;
};

function ContactRow({ contact, onDelete }: ContactRowProps) {
  return (
    <tr>
      <td className="px-4 py-2">{contact.firstName}</td>
      <td className="px-4 py-2">{contact.lastName}</td>
      <td className="px-4 py-2">{contact.phone}</td>
      <td className="px-4 py-2">{contact.email}</td>
      <td className="px-4 py-2">
        <BirthdayCell date={contact.birthday} />
      </td>
      <td className="px-4 py-2">
        <div className="flex items-center gap-3">
          <ConfirmDeleteButton
            confirmMessage={`Supprimer ${contact.firstName} ${contact.lastName} ?\nCette action est irréversible.`}
            onConfirm={() => onDelete(contact.id)}
          />
          <Link
            to={`/modifier/${contact.id}`}
            className="text-blue-600 hover:text-blue-700 hover:underline"
          >
            Modifier
          </Link>
        </div>
      </td>
    </tr>
  );
}

export default ContactRow;
