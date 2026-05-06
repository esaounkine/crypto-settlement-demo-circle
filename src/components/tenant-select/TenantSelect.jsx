import { TenantSelectionStorageManager } from '../../connectors/StorageManager.js';
import styles from './TenantSelect.module.css';

const tenantSelectionStorageManager = new TenantSelectionStorageManager();

const tenants = [
  { id: 'tenant-1', label: 'Bank 1', color: '#2563eb' },
  { id: 'tenant-2', label: 'Bank 2', color: '#f97316' },
];

export const TenantSelect = ({ tenants, selectedTenant, onTenantSelect }) => {
  const selectTenant = (tenantId) => (e) => {
    e.preventDefault();

    onTenantSelect(tenantId);
  };

  return <>
    <div className={styles.Container}>
      <div className={styles.Tumbler}>
        {tenants.map(tenant =>
          <a
            key={`tenant-${tenant.id}`}
            href={'#'}
            style={{ '--tenant-color': tenant.color }}
            className={selectedTenant.id === tenant.id ? styles.Active : styles.Option}
            onClick={selectTenant(tenant.id)}>{tenant.label}</a>)}
      </div>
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
    <div
      className={styles.TenantFrame}
      style={{ '--tenant-color': selectedTenant.color }}>
      <TenantSelect
        tenants={tenants}
        selectedTenant={selectedTenant}
        onTenantSelect={selectTenant}
      />
      {children({ tenant: selectedTenant })}
    </div>
  </>;
};
