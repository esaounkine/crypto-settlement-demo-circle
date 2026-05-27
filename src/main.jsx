import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import { Main } from './pages/Main.jsx';
import { WithNavigation } from './components/navigation/Navigation.jsx';
import { WithTenant } from './components/tenant-select/TenantSelect.jsx';
import 'font-awesome/css/font-awesome.min.css';
import { HydrateState } from './components/hydrate-state/HydrateState.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HydrateState>
      <WithTenant>
        {({ tenantId, roleId, userId }) =>
          <WithNavigation currentRoleId={roleId}>
            {({ sectionId }) => <>
              <Toaster position="bottom-center" />
              <Main key={tenantId}
                    sectionId={sectionId}
                    tenantId={tenantId}
                    roleId={roleId}
                    userId={userId} />
            </>}
          </WithNavigation>}
      </WithTenant>
    </HydrateState>
  </StrictMode>,
);
