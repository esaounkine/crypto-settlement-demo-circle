import styles from './Deposit.module.css';
import { keywordToPictFn } from '../../util/react-util.jsx';

export const Deposit = (d) => {
  const statusPict = keywordToPictFn({
    'complete': 'check',
    'pending': 'hourglass-half',
    'failed': 'times',
  });

  return <>
    <div className={styles.Container}>
      <div>{statusPict(d.status)}</div>
      <div>{d.amount.amount} {d.amount.currency}</div>
      <div>{d.destination.type}:{d.destination.id}</div>
    </div>
  </>;
};