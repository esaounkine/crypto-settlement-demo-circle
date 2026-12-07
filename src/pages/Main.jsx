import { useMemo } from 'react';
import { CachedCircleConnector } from '../connectors/circle.js';
import { APICacheStorageManager, SettingsStorageManager } from '../services/StorageService.js';
import { Settings } from '../containers/settings/Settings.jsx';
import { AddressBook } from '../containers/address-book/AddressBook.jsx';
import { ReceiveFlow } from '../containers/flow/ReceiveFlow.jsx';
import { SendFlow } from '../containers/flow/SendFlow.jsx';
import { LedgerService } from '../services/LedgerService.js';
import { WebhookEvents } from '../containers/webhook-events/WebhookEvents.jsx';

export const Main = ({ sectionId, tenantId, userId, roleId }) => {
  const settingsStorageManager = new SettingsStorageManager(tenantId);
  const ledgerService = new LedgerService();

  const [settings, updateSettings] = settingsStorageManager.useState();

  const circleConnector = useMemo(() => {
    console.log('Creating Circle Connector for tenant', tenantId);

    return new CachedCircleConnector(
      settings.circleApiKey,
      new APICacheStorageManager(tenantId),
    );
  }, [settings, tenantId]);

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
        return <ReceiveFlow
          circleConnector={circleConnector}
          ledgerService={ledgerService} />;
      case 'send':
        return <SendFlow
          circleConnector={circleConnector}
          ledgerService={ledgerService}
          userId={userId} />;
      default:
        return null;
    }
  };

  return <>
    {getSectionComponent()}
    <WebhookEvents circleConnector={circleConnector} />
  </>;
};
