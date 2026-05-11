import styles from './Withdrawal.module.css';
import { Dropdown } from '../dropdown/Dropdown.jsx';
import { keywordToPictFn } from '../../util/react-util.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';

export const Withdrawal = (w) => {
  const statusPict = keywordToPictFn({
    'complete': 'check',
    'pending': 'hourglass-half',
    'failed': 'times',
  });

  return <>
    <div className={styles.Container}>
      <div>{statusPict(w.status)}</div>
      <div>
        <CurrencyAmount amount={w.amount.amount} currency={w.amount.currency}/>
      </div>
      <div>{w.destination.type}:{w.destination.id}</div>
    </div>
  </>;
};

export const AddWithdrawalForm = ({ bankAccounts, submitForm }) => {
  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(['bankAccountId', 'amount', 'currency', 'ref']
      .map(id => [id, document.getElementById(id).value]));

    console.log('Withdrawal form data', formData);

    submitForm(formData);
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <input type={'text'} id={'amount'} placeholder={'amount'}/>
      <Dropdown id={'currency'} values={['USD']}/>
      <Dropdown id={'bankAccountId'} values={bankAccounts.map((b) => ({
        value: b.id,
        label: b.description
      }))}/>
      <input type={'text'} id={'ref'} placeholder={'ref'}/>
      <input type={'submit'} value={'Submit'}/>
    </form>
  </>;
};