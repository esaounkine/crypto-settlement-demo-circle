import styles from './Deposit.module.css';
import { statusPict } from '../../util/react-util.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';

export const Deposit = (d) => {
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