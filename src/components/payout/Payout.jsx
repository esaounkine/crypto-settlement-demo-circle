import styles from './Payout.module.css';
import { Dropdown } from '../dropdown/Dropdown.jsx';
import { keywordToPictFn } from '../../util/react-util.jsx';

export const Payout = (t) => {
  const statusPict = keywordToPictFn({
    'success': 'check',
    'pending': 'hourglass-half',
    'failed': 'times',
  });

  return <>
    <div className={styles.Container}>
      <div>{statusPict(t.status)}</div>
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
    <div className={'form-title'}>Create payout</div>
    <form onSubmit={onFormSubmit}>
      <Dropdown id={'recipientId'} values={recipients.map((r) => ({
        value: r.id,
        label: `${r.metadata?.nickname} / ${r.metadata?.email} / ${r.address} / ${r.chain}`
      }))}/>
      <input type={'text'} id={'amount'} placeholder={'amount'}/>
      <Dropdown id={'currency'} values={['USD']}/>
      <Dropdown id={'purpose'}
                values={[
                  // https://developers.circle.com/circle-mint/crypto-payouts-payment-reason-codes
                  { value: 'PMT000', label: 'Others', },
                  { value: 'PMT001', label: 'Invoice payment', },
                  { value: 'PMT002', label: 'Payment for services', },
                  { value: 'PMT003', label: 'Payment for software', },
                  { value: 'PMT004', label: 'Payment for imported goods', },
                  { value: 'PMT005', label: 'Travel services', },
                  { value: 'PMT007', label: 'Repayment of loans', },
                  { value: 'PMT008', label: 'Payroll', },
                  { value: 'PMT009', label: 'Payment of property rental', },
                  { value: 'PMT010', label: 'Information service charges', },
                  { value: 'PMT011', label: 'Advertising and public relations related expenses', },
                  { value: 'PMT012', label: 'Royalty fees, trademark fees, patent fees, and copyright fees', },
                  {
                    value: 'PMT013',
                    label: 'Fees for brokers, front end fee, commitment fee, guarantee fee, and custodian fee',
                  },
                  {
                    value: 'PMT014',
                    label: 'Fees for advisors, technical assistance, and academic knowledge including remuneration for specialists',
                  },
                  { value: 'PMT015', label: 'Representative office expenses', },
                  { value: 'PMT016', label: 'Tax payment', },
                  { value: 'PMT017', label: 'Transportation fees for goods', },
                  { value: 'PMT018', label: 'Construction costs/expenses', },
                  { value: 'PMT019', label: 'Insurance premium', },
                  { value: 'PMT020', label: 'General goods trades (offline)', },
                  { value: 'PMT021', label: 'Insurance claims payment', },
                  { value: 'PMT022', label: 'Remittance payments to friends or family', },
                  { value: 'PMT023', label: 'Education-related student expenses', },
                  { value: 'PMT024', label: 'Medical treatment', },
                  { value: 'PMT025', label: 'Donations', },
                  { value: 'PMT026', label: 'Mutual fund investment', },
                  { value: 'PMT027', label: 'Currency exchange', },
                  { value: 'PMT028', label: 'Advance payments for goods', },
                  { value: 'PMT029', label: 'Merchant settlement', },
                  { value: 'PMT030', label: 'Repatriation fund settlement', },
                ]}/>
      <input type={'submit'} value={'Submit'}/>
    </form>
  </>;
};