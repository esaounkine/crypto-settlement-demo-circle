import { TenantRoleSelectionStorageManager } from '../../services/StorageService.js';
import styles from './TenantSelect.module.css';

const tenantRoleSelectionStorageManager = new TenantRoleSelectionStorageManager();

const tenants = [
  { id: 'tenant-1', label: 'Bank 1', color: '#2563eb' },
  { id: 'tenant-2', label: 'Bank 2', color: '#f97316' },
];

const roles = [
  { id: 'role-admin', label: 'Admin', color: '#f10a24' },
  { id: 'role-cust', label: 'Customer', color: '#001b58' },
];

export const TenantSelect = (
  {
    tenants,
    selectedTenant,
    selectedRole,
    onTenantRoleSelect,
  }) => {
  const selectTenant = (tenantId) => (e) => {
    e.preventDefault();

    onTenantRoleSelect({ tenantId });
  };

  const selectRole = (roleId) => (e) => {
    e.preventDefault();

    onTenantRoleSelect({ roleId });
  };

  return <>
    <div className={styles.Container}>
      <div className={styles.Tumbler}>
        {roles.map(role =>
          <a
            key={`role-${role.id}`}
            href={'#'}
            style={{ '--background-color': role.color }}
            className={selectedRole.id === role.id ? styles.Active : styles.Option}
            onClick={selectRole(role.id)}>{role.label}</a>)}
      </div>
      <div className={styles.Tumbler}>
        {tenants.map(tenant =>
          <a
            key={`tenant-${tenant.id}`}
            href={'#'}
            style={{ '--background-color': tenant.color }}
            className={selectedTenant.id === tenant.id ? styles.Active : styles.Option}
            onClick={selectTenant(tenant.id)}>{tenant.label}</a>)}
      </div>
    </div>
  </>;
};

export const WithTenant = ({ children }) => {
  const [tenantRoleSelection, updateTenantRoleSelection] = tenantRoleSelectionStorageManager.useState();

  const selectedTenant = tenantRoleSelection.currentTenantId
    ? tenants.find(tenant => tenant.id === tenantRoleSelection.currentTenantId) ?? tenants[0]
    : tenants[0];
  const selectedRole = tenantRoleSelection.currentRoleId
    ? roles.find(role => role.id === tenantRoleSelection.currentRoleId) ?? roles[0]
    : roles[0];

  const selectTenantRole = ({ tenantId, roleId }) => {
    updateTenantRoleSelection({
      currentTenantId: tenantId ?? selectedTenant.id,
      currentRoleId: roleId ?? selectedRole.id,
    });
  };

  return <>
    <div
      className={styles.TenantFrame}
      style={{ '--tenant-color': selectedTenant.color }}>
      <TenantSelect
        tenants={tenants}
        selectedTenant={selectedTenant}
        selectedRole={selectedRole}
        onTenantRoleSelect={selectTenantRole}
      />
      {children({
        tenantId: selectedTenant.id,
        roleId: selectedRole.id,
        userId: `${selectedTenant.id}-${selectedRole.id}-user`,
      })}
    </div>
  </>;
};
