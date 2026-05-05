import './App.module.css';
import { Liquidity } from '../containers/liquidity/Liquidity.jsx';
import { ApiKeyInput } from '../containers/settings/ApiKeyInput.jsx';
import { useMemo, useState } from 'react';
import { CircleConnector } from '../connectors/circle.js';
import { Transfers } from '../containers/transfer/Transfers.jsx';
import { Payins } from '../containers/payins/Payins.jsx';
import { Logo } from '../components/logo/Logo.jsx';

export const App = () => {
  const [circleApiKey, setCircleApiKey] = useState(import.meta.env.VITE_CIRCLE_API_KEY);
  const circleConnector = useMemo(() => {
    return new CircleConnector(circleApiKey);
  }, [circleApiKey]);

  const setApiKey = (apiKey) => {
    setCircleApiKey(apiKey);
  };


  return (<>
    <main className="container">
      <Logo/>
      <ApiKeyInput onKeySet={setApiKey} currentValue={circleApiKey}/>
      <Liquidity circleConnector={circleConnector}/>
      <Transfers circleConnector={circleConnector}/>
      <Payins circleConnector={circleConnector}/>
    </main>
  </>);
};


