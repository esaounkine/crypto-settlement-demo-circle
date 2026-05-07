import { useMemo } from 'react';
import { CachedCircleConnector } from '../connectors/circle.js';
import { APICacheStorageManager, SettingsStorageManager } from '../connectors/StorageManager.js';
import { Settings } from '../containers/settings/Settings.jsx';
import { Transfers } from '../containers/transfer/Transfers.jsx';
import { Payins } from '../containers/payins/Payins.jsx';
import { AddressBook } from '../containers/address-book/AddressBook.jsx';

export const Main = ({ sectionId, tenant }) => {
  const settingsStorageManager = new SettingsStorageManager(tenant.id);

  const [settings, updateSettings] = settingsStorageManager.useState();

  const circleConnector = useMemo(() => {
    console.log('Creating Circle Connector for tenant', tenant.id);

    return new CachedCircleConnector(
      settings.circleApiKey,
      new APICacheStorageManager(tenant.id),
    );
  }, [settings, tenant.id]);

  const getSectionComponent = () => {
    switch (sectionId) {
      case 'settings':
        return <Settings
          settings={settings}
          updateSettings={updateSettings}
          circleConnector={circleConnector}
        />;
      case 'transfers':
        return <Transfers circleConnector={circleConnector} />;
      case 'payins':
        return <Payins circleConnector={circleConnector} />;
      case 'address-book':
        return <AddressBook circleConnector={circleConnector} />;
      default:
        return null;
    }
  };

  return <>
    {getSectionComponent()}
  </>;
};
