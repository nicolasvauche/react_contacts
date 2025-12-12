import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) throw new Error('Élément #root introuvable');

  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} catch (err) {
  console.error('Erreur lors du démarrage de l’application :', err);
}
