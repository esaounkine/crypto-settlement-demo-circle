import { useMemo } from 'react';
import { CachedCircleConnector } from '../connectors/circle.js';
import { APICacheStorageManager, SettingsStorageManager } from '../connectors/StorageManager.js';
import { Settings } from '../containers/settings/Settings.jsx';
import { AddressBook } from '../containers/address-book/AddressBook.jsx';
import { ReceiveFlow } from '../containers/flow/ReceiveFlow.jsx';
import { SendFlow } from '../containers/flow/SendFlow.jsx';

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
      case 'address-book':
        return <AddressBook circleConnector={circleConnector} />;
      case 'receive':
        return <ReceiveFlow circleConnector={circleConnector} />;
      case 'send':
        return <SendFlow circleConnector={circleConnector} />;
      default:
        return null;
    }
  };

  return <>
    {getSectionComponent()}
  </>;
};
