import { Link } from 'react-router';
import type { Contact } from '../../types/Contact';

type ContactTableProps = {
  contacts: Contact[];
  onDelete: (id: string) => void;
};

function isBirthdayToday(dateString?: string): boolean {
  if (!dateString) return false;
  const today = new Date();
  const d = new Date(dateString);
  return d.getDate() === today.getDate() && d.getMonth() === today.getMonth();
}

function getAge(dateString?: string): number | null {
  if (!dateString) return null;
  const d = new Date(dateString);
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const hasNotHadBirthdayThisYear =
    today.getMonth() < d.getMonth() ||
    (today.getMonth() === d.getMonth() && today.getDate() < d.getDate());
  if (hasNotHadBirthdayThisYear) age -= 1;
  return age;
}

function confirmDelete(contact: Contact): boolean {
  return window.confirm(
    `Supprimer ${contact.firstName} ${contact.lastName} ?\nCette action est irréversible.`
  );
}

const ContactTable = ({ contacts, onDelete }: ContactTableProps) => {
  if (!contacts?.length) {
    return (
      <p className="p-4 text-center text-slate-500">
        Aucun contact pour l’instant. Ajoutez quelqu’un à l'aide du formulaire juste au-dessus.
      </p>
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
          {contacts.map((c) => {
            const birthdayToday = isBirthdayToday(c.birthday);
            const age = getAge(c.birthday);

            return (
              <tr key={c.id}>
                <td className="px-4 py-2">{c.firstName}</td>
                <td className="px-4 py-2">{c.lastName}</td>
                <td className="px-4 py-2">{c.phone}</td>
                <td className="px-4 py-2">{c.email}</td>

                <td className="px-4 py-2">
                  <div className="flex items-center gap-1">
                    <span>{c.birthday}</span>
                    {birthdayToday && (
                      <>
                        <span className="ml-1">🎂</span>
                        {age !== null && (
                          <span className="text-pink-600 font-semibold">({age} ans)</span>
                        )}
                      </>
                    )}
                  </div>
                </td>

                <td className="px-4 py-2">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (confirmDelete(c)) {
                          onDelete(c.id);
                        }
                      }}
                      className="text-red-600 hover:text-red-700 hover:underline"
                    >
                      Supprimer
                    </button>

                    <Link
                      to={`/modifier/${c.id}`}
                      className="text-blue-600 hover:text-blue-700 hover:underline"
                    >
                      Modifier
                    </Link>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ContactTable;
