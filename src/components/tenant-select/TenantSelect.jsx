import { TenantSelectionStorageManager } from '../../connectors/StorageManager.js';
import styles from './TenantSelect.module.css';

const tenantSelectionStorageManager = new TenantSelectionStorageManager();

const tenants = [
  { id: 'tenant-1', label: 'Bank 1' },
  { id: 'tenant-2', label: 'Bank 2' },
];

export const TenantSelect = ({ tenants, selectedTenant, onTenantSelect }) => {
  const selectTenant = (tenantId) => (e) => {
    e.preventDefault();

    onTenantSelect(tenantId);
  };

  return <>
    <div className={styles.Container}>
      {tenants.map(tenant =>
        <a
          key={`tenant-${tenant.id}`}
          href={'#'}
          className={selectedTenant.id === tenant.id ? styles.Active : ''}
          onClick={selectTenant(tenant.id)}>{tenant.label}</a>)}
    </div>
  </>;
};

export const WithTenant = ({ children }) => {
  const [tenantSelection, updateTenantSelection] = tenantSelectionStorageManager.useState();
  const currentTenantId = tenantSelection.currentTenantId ?? tenants[0].id;
  const selectedTenant = tenants.find(tenant => tenant.id === currentTenantId) ?? tenants[0];

  const selectTenant = (tenantId) => {
    updateTenantSelection({ currentTenantId: tenantId });
  };

  return <>
    <TenantSelect
      tenants={tenants}
      selectedTenant={selectedTenant}
      onTenantSelect={selectTenant}
    />
    {children({ tenant: selectedTenant })}
  </>;
};
