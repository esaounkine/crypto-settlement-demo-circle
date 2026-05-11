import styles from './Deposit.module.css';
import { keywordToPictFn } from '../../util/react-util.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';

export const Deposit = (d) => {
  const statusPict = keywordToPictFn({
    'complete': 'check',
    'pending': 'hourglass-half',
    'failed': 'times',
  });

  return <>
    <div className={styles.Container}>
      <div>{statusPict(d.status)}</div>
      <div>
        <CurrencyAmount {...d.amount} />
      </div>
      <div>{d.destination.type}:{d.destination.id}</div>
    </div>
  </>;
};