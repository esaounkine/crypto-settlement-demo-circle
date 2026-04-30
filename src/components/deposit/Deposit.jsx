import styles from './Deposit.module.css';

export const Deposit = (d) => {
  return <>
    <div className={styles.Container}>
      <div>{d.status}</div>
      <div>{d.amount.amount} {d.amount.currency}</div>
      <div>{d.destination.type}:{d.destination.id}</div>
    </div>
  </>;
};