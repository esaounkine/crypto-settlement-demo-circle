import styles from './Payout.module.css';
import { Dropdown } from '../dropdown/Dropdown.jsx';

export const Payout = (t) => {
  return <>
    <div className={styles.Container}>
      <div>{t.status}</div>
      <div>{t.id}</div>
      <div>Destination {t.destination.type}:{t.destination.id}</div>
      <div>{!t.destination.chain ? null : `${t.destination.chain} /`} {t.destination.address}</div>
      <div>{t.amount.amount} {t.amount.currency} &rarr; {t.toAmount.amount} {t.toAmount.currency}</div>
      <div>{(t.fees ?? []).map((f, i) =>
        <div key={`fee-${i}`}>{f.amount}/{f.currency}/{f.type}</div>)}</div>
      <div>{t.transactionHash}</div>
      <div>{t.errorCode}</div>
    </div>
  </>;
};

export const CreatePayoutForm = ({ recipients, submitForm }) => {
  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(['recipientId', 'amount', 'currency', 'purpose']
      .map(id => [id, document.getElementById(id).value]));

    console.log('Payout form data', formData);

    submitForm(formData);
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <select id={'recipientId'}>
        {recipients.map((r, i) =>
          <option key={`recipient-${i}`}
                  value={r.id}>{r.metadata?.nickname} / {r.metadata?.email} / {r.address} / {r.chain}</option>)}
      </select>
      <input type={'text'} id={'amount'} placeholder={'amount'}/>
      <Dropdown id={'currency'} values={['USD']}/>
      <Dropdown id={'purpose'}
                values={[
                  // https://developers.circle.com/circle-mint/crypto-payouts-payment-reason-codes
                  'PMT000', 'PMT001', 'PMT002', 'PMT003', 'PMT004', 'PMT005', 'PMT007', 'PMT008', 'PMT009', 'PMT010', 'PMT011', 'PMT012', 'PMT013', 'PMT014', 'PMT015', 'PMT016', 'PMT017', 'PMT018', 'PMT019', 'PMT020', 'PMT021', 'PMT022', 'PMT023', 'PMT024', 'PMT025', 'PMT026', 'PMT027', 'PMT028', 'PMT029', 'PMT030'
                ]}/>
      <input type={'submit'} value={'Submit'}/>
    </form>
  </>;
};