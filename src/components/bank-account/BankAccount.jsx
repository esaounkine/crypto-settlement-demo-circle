import styles from './BankAccount.module.css';

export const BankAccount = ({ type, status, description, createdAt }) => {
  return <>
    <div className={styles.Container}>
      <div>{description}</div>
      <div>{type}</div>
      <div>{status}</div>
      <div>{createdAt}</div>
    </div>
  </>;
};