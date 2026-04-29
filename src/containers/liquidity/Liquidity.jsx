import styles from './Liquidity.module.css';
import { useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';
import { Wallet } from '../../components/wallet/Wallet.jsx';
import { BankAccount } from '../../components/bank-account/BankAccount.jsx';

export const Liquidity = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [wallets, setWallets] = useState([]);
  const [bankAccounts, setBankAccounts] = useState([]);

  const getBalances = async () => {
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

  const onBankDeposit = async () => {
    return getBalances();
  };

  return (<>
    <section className={styles.Container}>
      <div className={styles.Title}>Liquidity</div>
      <div className={styles.Group}>
        <div className={styles.Subtitle}>Balances</div>
        <div className={styles.GroupControls}>
          <a href={'#'} onClick={getBalances}>Refresh</a>
        </div>

        {balances.map((b, i) =>
          <Balance key={`balance-${i}`} currency={b.currency} value={b.amount}/>)}

      </div>
      <div className={styles.Group}>
        <div className={styles.Subtitle}>Wallets</div>
        <div className={styles.GroupControls}>
          <a href={'https://faucet.circle.com/'}>Faucet</a>
          <a href={'#'} onClick={getWallets}>Refresh</a>
        </div>

        {wallets.map((w, i) =>
          <Wallet key={`wallet-${i}`} chain={w.chain} currency={w.currency} address={w.address}/>)}
      </div>
      <div className={styles.Group}>
        <div className={styles.Subtitle}>Bank accounts</div>
        <div className={styles.GroupControls}>
          <a href={'#'} onClick={getBankAccounts}>Refresh</a>
        </div>

        {bankAccounts.map((a, i) =>
          <BankAccount key={`account-${i}`} {...a} onDepositComplete={onBankDeposit}
                       circleConnector={circleConnector}/>)}
      </div>

    </section>

  </>);
};