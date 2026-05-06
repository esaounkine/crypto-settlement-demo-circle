import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Main } from './pages/Main.jsx';
import { WithNavigation } from './components/navigation/Navigation.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WithNavigation>
      {({ sectionId }) => <Main sectionId={sectionId} />}
    </WithNavigation>
  </StrictMode>,
);
