import styles from './Payout.module.css';
import { Dropdown } from '../dropdown/Dropdown.jsx';
import { keywordToPictFn } from '../../util/react-util.jsx';
import { DateTime } from '../date/DateTime.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';

export const Payout = ({ recipients, ...t }) => {
  const statusPict = keywordToPictFn({
    'complete': 'check',
    'pending': 'hourglass-half',
    'failed': 'times',
  });

  const recipientType = t.destination.type;
  const recipient = recipientType === 'address_book'
    ? recipients.find(r => r.id === t.destination.id)
    : null;

  const amountSent = t.amount.amount === t.toAmount.amount
    ? <><CurrencyAmount {...t.amount} /></>
    : <><CurrencyAmount {...t.amount} /> &rarr; <CurrencyAmount {...t.toAmount} /></>;

  const elapsedTimeS = Math.ceil(
    (
      new Date(t.updateDate).getTime() - new Date(t.createDate).getTime()
    ) / 1000);

  const getScannerLink = (chain, address, isTestnet = true) => {
    if (!chain || !address) {
      return null;
    }

    switch (chain) {
      case 'AVAX':
        return `https://${isTestnet ? 'testnet.' : ''}avascan.info/blockchain/all/address/${address}/transactions`;
      case 'SOL':
        return `https://solscan.io/account/${address}${isTestnet ? '?cluster=devnet' : ''}`;
      case 'ETH':
        return `https://${isTestnet ? 'sepolia.' : ''}etherscan.io/address/${address}#tokentxns/`;
      case 'XRP':
        return `https://${isTestnet ? 'testnet.' : ''}xrpl.org/accounts/${address}`;
      case 'XLM':
        return `https://${isTestnet ? 'testnet.' : ''}stellarchain.io/address/${address}`;
      default:
        return null;
    }
  };
  const scannerLink = getScannerLink(recipient?.chain, recipient?.address);

  return <>
    <div className={styles.Container}>
      <div className={styles.Row}>
        {statusPict(t.status)}
        <DateTime value={t.createDate} />
        {!t.updateDate ? null
          : <>
            <span>&rarr;</span>
            <DateTime value={t.updateDate} />
            <span>({elapsedTimeS} sec)</span>
          </>}
      </div>
      <div className={styles.Row}>
        <span className={styles.DatumLabel}>Sent to:</span>
        {recipient
          ? <>
            <span>{recipient.metadata?.nickname}</span>
            {!scannerLink ? null
              : <a href={scannerLink} target={'_blank'}>Scanner</a>}
          </>
          : `${t.destination.type} ${t.destination.id}`}
      </div>
      <div className={styles.Row}>
        <span className={styles.DatumLabel}>Amount sent:</span>
        {amountSent}
      </div>
      {!t.fees ? null
        : <div className={styles.Row}>
          <span className={styles.DatumLabel}>Fees:</span>
          {t.fees.amount} {t.fees.currency}
        </div>}
      {!t.networkFees ? null
        : <div className={styles.Row}>
          <span className={styles.DatumLabel}>Network fees:</span>
          {t.networkFees.amount} {t.networkFees.currency}
        </div>}
      {!t.transactionHash ? null
        : <div className={styles.Row}>
          <span className={styles.DatumLabel}>Tx hash:</span>
          {t.transactionHash}
        </div>}
      {!t.errorCode ? null
        : <div className={styles.Row}>
          <span className={styles.DatumLabel}>Error code:</span>
          {t.errorCode}
        </div>}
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
      <Dropdown id={'recipientId'} values={recipients.map((r) => ({
        value: r.id,
        label: `${r.metadata?.nickname} / ${r.metadata?.email} / ${r.address} / ${r.chain}`,
      }))} />
      <input type={'text'} id={'amount'} placeholder={'amount'} />
      <Dropdown id={'currency'} values={['USD']} />
      <Dropdown id={'purpose'}
                values={[
                  // https://developers.circle.com/circle-mint/crypto-payouts-payment-reason-codes
                  { value: 'PMT000', label: 'Others' },
                  { value: 'PMT001', label: 'Invoice payment' },
                  { value: 'PMT002', label: 'Payment for services' },
                  { value: 'PMT003', label: 'Payment for software' },
                  { value: 'PMT004', label: 'Payment for imported goods' },
                  { value: 'PMT005', label: 'Travel services' },
                  { value: 'PMT007', label: 'Repayment of loans' },
                  { value: 'PMT008', label: 'Payroll' },
                  { value: 'PMT009', label: 'Payment of property rental' },
                  { value: 'PMT010', label: 'Information service charges' },
                  { value: 'PMT011', label: 'Advertising and public relations related expenses' },
                  { value: 'PMT012', label: 'Royalty fees, trademark fees, patent fees, and copyright fees' },
                  {
                    value: 'PMT013',
                    label: 'Fees for brokers, front end fee, commitment fee, guarantee fee, and custodian fee',
                  },
                  {
                    value: 'PMT014',
                    label: 'Fees for advisors, technical assistance, and academic knowledge including remuneration for specialists',
                  },
                  { value: 'PMT015', label: 'Representative office expenses' },
                  { value: 'PMT016', label: 'Tax payment' },
                  { value: 'PMT017', label: 'Transportation fees for goods' },
                  { value: 'PMT018', label: 'Construction costs/expenses' },
                  { value: 'PMT019', label: 'Insurance premium' },
                  { value: 'PMT020', label: 'General goods trades (offline)' },
                  { value: 'PMT021', label: 'Insurance claims payment' },
                  { value: 'PMT022', label: 'Remittance payments to friends or family' },
                  { value: 'PMT023', label: 'Education-related student expenses' },
                  { value: 'PMT024', label: 'Medical treatment' },
                  { value: 'PMT025', label: 'Donations' },
                  { value: 'PMT026', label: 'Mutual fund investment' },
                  { value: 'PMT027', label: 'Currency exchange' },
                  { value: 'PMT028', label: 'Advance payments for goods' },
                  { value: 'PMT029', label: 'Merchant settlement' },
                  { value: 'PMT030', label: 'Repatriation fund settlement' },
                ]} />
      <input type={'submit'} value={'Submit'} />
    </form>
  </>;
};