import styles from './CurrencyAmount.module.css';
import { classes } from '../../util/utils.js';

export const CurrencyAmount = ({ currency, amount, highlight = false }) => {
  const numberAmount = Number(amount);
  const isNegative = numberAmount < 0;
  const isPositive = numberAmount > 0;

  return <>
    <div className={classes(
      styles.Container,
      highlight ? styles.Highlight : null,
      isNegative ? styles.Negative : null,
      isPositive ? styles.Positive : null,
    )}>
      <div className={styles.Amount}>{amount}</div>
      <div className={styles.Currency}>{currency}</div>
    </div>
  </>;
};