import { useMemo } from 'react';
import { CircleConnector } from '../connectors/circle.js';
import { SettingsStorageManager } from '../connectors/StorageManager.js';
import { Settings } from '../containers/settings/Settings.jsx';
import { Liquidity } from '../containers/liquidity/Liquidity.jsx';
import { Transfers } from '../containers/transfer/Transfers.jsx';
import { Payins } from '../containers/payins/Payins.jsx';

const settingsStorageManager = new SettingsStorageManager();

export const Main = ({ sectionId }) => {
  const [settings, , updateSettings] = settingsStorageManager.useState();
  const circleConnector = useMemo(() => {
    return new CircleConnector(settings.circleApiKey);
  }, [settings]);

  const setApiKey = (apiKey) => {
    updateSettings({ circleApiKey: apiKey });
  };

  const getSectionComponent = () => {
    switch (sectionId) {
      case 'settings':
        return <Settings settings={settings} onApiKeySet={setApiKey} />;
      case 'liquidity':
        return <Liquidity circleConnector={circleConnector} />;
      case 'transfers':
        return <Transfers circleConnector={circleConnector} />;
      case 'payins':
        return <Payins circleConnector={circleConnector} />;
      default:
        return null;
    }
  };

  return <>
    {getSectionComponent()}
  </>;
};
