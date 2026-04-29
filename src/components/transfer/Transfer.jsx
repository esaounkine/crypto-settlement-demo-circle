import styles from './Transfer.module.css';
import { CurrencySelect } from '../currency-select/CurrencySelect.jsx';

export const Transfer = (t) => {
  return <>
    <div className={styles.Container}>
      <div>{t.status}</div>
      <div>{t.destination.addressTag}</div>
      <div>{!t.destination.chain ? null : `${t.destination.chain} /`} {t.destination.address}</div>
      <div>{t.amount.amount}</div>
      <div>{t.amount.currency}</div>
      <div>{(t.fees ?? []).map((f, i) =>
        <div key={`fee-${i}`}>{f.amount}/{f.currency}/{f.type}</div>)}</div>
      <div>{t.transactionHash}</div>
      <div>{t.errorCode}</div>
    </div>
  </>;
};

export const CreateTransferForm = ({ recipients, submitForm }) => {
  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(['addressId', 'amount', 'currency', 'ref']
      .map(id => [id, document.getElementById(id).value]));

    console.log('Transfer form data', formData);

    submitForm(formData);
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <select id={'addressId'}>
        {recipients.map((r, i) =>
          <option key={`recipient-${i}`}
                  value={r.id}>{r.metadata?.nickname} / {r.metadata?.email} / {r.address} / {r.chain}</option>)}
      </select>
      <input type={'text'} id={'amount'} placeholder={'amount'}/>
      <CurrencySelect id={'currency'} value={'USD'}/>
      <input type={'text'} id={'ref'} placeholder={'ref'}/>
      <input type={'submit'} value={'Submit'}/>
    </form>
  </>;
};