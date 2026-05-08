import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Main } from './pages/Main.jsx';
import { WithNavigation } from './components/navigation/Navigation.jsx';
import { WithTenant } from './components/tenant-select/TenantSelect.jsx';
import 'font-awesome/css/font-awesome.min.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WithTenant>
      {({ tenant }) =>
        <WithNavigation>
          {({ sectionId }) =>
            <Main key={tenant.id} sectionId={sectionId} tenant={tenant} />}
        </WithNavigation>}
    </WithTenant>
  </StrictMode>,
);
