import styles from './Liquidity.module.css';
import { useEffect, useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';
import { Wallet } from '../../components/wallet/Wallet.jsx';
import { BankAccount } from '../../components/bank-account/BankAccount.jsx';

export const Liquidity = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [wallets, setWallets] = useState([]);
  const [bankAccounts, setBankAccounts] = useState([]);

  const getBalance = async () => {
    const res = await circleConnector.getBalances();

    setBalances(res.available);
  };

  const getWallets = async () => {
    const res = await circleConnector.getWallets();

    setWallets(res);
  };

  const getBankAccounts = async () => {
    const res = await circleConnector.getBankAccounts();

    setBankAccounts(res);
  };

  return (<>
    <section className={styles.Container}>
      <div className={styles.Title}>Liquidity</div>
      <div className={styles.Group}>
        <div className={styles.Subtitle}>Balances</div>
        <a href={'#'} className={styles.RefreshButton} onClick={getBalance}>Refresh</a>

        {balances.map((b, i) =>
          <Balance key={`balance-${i}`} currency={b.currency} value={b.amount}/>)}

      </div>
      <div className={styles.Group}>
        <div className={styles.Subtitle}>Liquidity wallets</div>
        <a href={'#'} className={styles.RefreshButton} onClick={getWallets}>Refresh</a>

        {wallets.map((w, i) =>
          <Wallet key={`wallet-${i}`} chain={w.chain} currency={w.currency} address={w.address}/>)}
      </div>
      <div className={styles.Group}>
        <div className={styles.Subtitle}>Bank accounts</div>
        <a href={'#'} className={styles.RefreshButton} onClick={getBankAccounts}>Refresh</a>

        {bankAccounts.map((a, i) =>
          <BankAccount key={`account-${i}`} createdAt={a.createDate} type={a.type} description={a.description}
                       status={a.status}/>)}
      </div>

    </section>

  </>);
};