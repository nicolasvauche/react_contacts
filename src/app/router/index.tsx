import { BrowserRouter, Route, Routes } from 'react-router';
import Homepage from '../../pages/Homepage';
import Editpage from '../../pages/Editpage';
import type { Contact } from '../../types/Contact';

type RouterProps = {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
};

function Router({ contacts, setContacts }: RouterProps) {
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

export default Router;
