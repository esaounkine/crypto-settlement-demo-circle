import styles from './Balance.module.css';

export const Balance = ({ currency, value }) => {
  return (<>
    <div className={styles.Container}>
      <div>{value}</div>
      <div>{currency}</div>
    </div>
  </>);
};