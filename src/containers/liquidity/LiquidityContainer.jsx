import styles from './LiquidityContainer.module.css';
import { useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';

export const LiquidityContainer = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);

  const getBalance = async () => {
    const balances = await circleConnector.getBalances();

    setBalances(balances.available);
  };

  return (<>
    <section className={styles.Container}>
      <div className={'title'}>Liquidity</div>
      <div className={styles.Group}>
        <div className={'sub-title'}>Balances</div>
        <a href={'#'} className={styles.RefreshButton} onClick={getBalance}>Refresh</a>

        {
          balances.map((b, i) =>
            <Balance key={`balance-${i}`} currency={b.currency} value={b.amount}/>)
        }

      </div>
      <div className={'sub-title'}>Liquidity wallet</div>
      <div className={'sub-title'}>Bank account</div>
      <div className={'sub-title'}>Wire instructions</div>

    </section>

  </>);
};