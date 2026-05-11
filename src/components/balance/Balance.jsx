import styles from './Balance.module.css';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';

export const Balance = ({ currency, value }) => {
  return (<>
    <div className={styles.Container}>
      <CurrencyAmount currency={currency} amount={value} />
    </div>
  </>);
};