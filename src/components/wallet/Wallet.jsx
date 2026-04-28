import styles from './Wallet.module.css';

export const Wallet = ({ chain, currency, address }) => {
  return <>
    <div className={styles.Container}>
      <div>{chain}</div>
      <div>{currency}</div>
      <div>{address}</div>
    </div>
  </>;
};