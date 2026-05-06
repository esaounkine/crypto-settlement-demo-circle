import './App.module.css';
import { Liquidity } from '../containers/liquidity/Liquidity.jsx';
import { ApiKeyInput } from '../containers/settings/ApiKeyInput.jsx';
import { useMemo } from 'react';
import { CircleConnector } from '../connectors/circle.js';
import { Transfers } from '../containers/transfer/Transfers.jsx';
import { Payins } from '../containers/payins/Payins.jsx';
import { Logo } from '../components/logo/Logo.jsx';
import { SettingsStorageManager } from '../connectors/StorageManager.js';

const settingsStorageManager = new SettingsStorageManager();

export const App = () => {
  const [settings, setSettings] = settingsStorageManager.useState();
  const circleConnector = useMemo(() => {
    return new CircleConnector(settings.circleApiKey);
  }, [settings]);

  const setApiKey = (apiKey) => {
    setSettings(prev => ({
      ...prev,
      circleApiKey: apiKey,
    }));
  };


  return (<>
    <main className="container">
      <Logo />
      <ApiKeyInput onKeySet={setApiKey} currentValue={settings.circleApiKey} />
      <Liquidity circleConnector={circleConnector} />
      <Transfers circleConnector={circleConnector} />
      <Payins circleConnector={circleConnector} />
    </main>
  </>);
};
