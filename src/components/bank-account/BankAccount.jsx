import styles from './BankAccount.module.css';
import { useEffect, useState } from 'react';
import { statusPict } from '../../util/react-util.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';
import { DateTime } from '../date/DateTime.jsx';
import { classes } from '../../util/utils.js';
import { CountryIndicator } from '../country-indicator/CountryIndicator.jsx';
import { Input } from '../input/Input.jsx';

export const BankAccount = (
  {
    id, status, createDate, bankAddress, trackingRef,
    circleConnector,
  },
) => {
  const [isSendingWire, setSendingWire] = useState(false);
  const [instructions, setInstructions] = useState(null);
  const [depositAmount, setDepositAmount] = useState(0);
  const [mockWire, setMockWire] = useState(null);

  useEffect(() => {
    getDepositInstructions();
  }, [id]);

  const getDepositInstructions = async () => {
    const res = await circleConnector.getWireInstructions({
      bankAccountId: id,
      currency: 'USD',
    });

    setInstructions(res);
  };

  const depositViaWire = async ({ trackingRef, accountNumber, amount, currency }) => {
    if (isSendingWire) {
      throw new Error('Wiring is currently in progress');
    }

    setSendingWire(true);

    const res = await circleConnector.mockWirePayment({
      trackingRef,
      accountNumber,
      amount,
      currency,
    });

    setMockWire(res);
    setSendingWire(false);

    if (res.status === 'pending') {
      console.warn('The sandbox environment processes mock wire deposits in batches. A mock wire may take up to 15 minutes to complete.');
    }
  };

  const mockDeposit = () => {
    depositViaWire({
      currency: instructions.beneficiaryBank.currency,
      accountNumber: instructions.beneficiaryBank.accountNumber,
      trackingRef: trackingRef,
      amount: depositAmount,
    });
  };

  const bankCountry = bankAddress?.country || instructions?.beneficiaryBank?.country;

  return <>
    <div className={styles.Col}>
      <div className={styles.Row}>
        <span>{statusPict(status)}</span>
        <DateTime value={createDate} />
        {!bankCountry ? null : <CountryIndicator country={bankCountry} />}
      </div>
      <div className={styles.Row}>
        <div className={classes(styles.Col, styles.DetailsBody)}>
          <span className={styles.DetailHeader}>Bank address</span>
          <span>Bank name: {bankAddress.bankName}</span>
          <span>Address: {bankAddress.line1}</span>
          <span>{bankAddress.city}, {bankAddress.district}</span>
          <span>{bankAddress.country}</span>
        </div>

        {!instructions ? null : <>
          <div className={classes(styles.Col, styles.DetailsBody)}>
            <span className={styles.DetailHeader}>Wire Deposit Instructions</span>
            <span>Beneficiary: {instructions.beneficiary.name}</span>
            <span>Bank name: {instructions.beneficiaryBank.name}</span>
            <span>BIC: {instructions.beneficiaryBank.swiftCode}</span>
            <span>Account number: {instructions.beneficiaryBank.accountNumber}</span>
            <span>Routing number: {instructions.beneficiaryBank.routingNumber}</span>
            <span>Currency: {instructions.beneficiaryBank.currency}</span>
          </div>
        </>}
      </div>
      <div className={styles.Row}>
        <div className={styles.DatumLabel}>Tracking ref</div>
        <span>{trackingRef}</span>
      </div>

      <div className={styles.Col}>
        <div className={styles.DatumLabel}>Mock Wire</div>
        <div className={styles.Row}>
          <input type={'number'} placeholder={'Amount'}
                 onChange={(e) => setDepositAmount(e.target.value)}
                 value={depositAmount}
                 className={styles.InputAmount}
          />
          <button onClick={mockDeposit}>Wire</button>
        </div>
      </div>

      {!mockWire ? null : <>
        <div className={styles.Row}>
          <div>{statusPict(mockWire.status)}</div>
          <div>
            <CurrencyAmount {...mockWire.amount} />
          </div>
          <div>Ref: {mockWire.trackingRef}</div>
        </div>
        <div className={styles.Row}>
          <div
            className={styles.Note}>{'The sandbox environment processes mock wire deposits in batches. A mock wire may take up to 15 minutes to complete.'}</div>
        </div>
      </>}
    </div>
  </>;
};

export const LinkBankAccountForm = ({ submitForm }) => {
  const [bankCountry, setBankCountry] = useState('');
  const [beneficiaryCountry, setBeneficiaryCountry] = useState('');

  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries([
      'iban',
      'accountNumber',
      'routingNumber',
      'beneficiaryName',
      'beneficiaryCountry',
      'beneficiaryPostalCode',
      'beneficiaryCity',
      'beneficiaryLine1',
      'beneficiaryLine2',
      'beneficiaryDistrict',
      'bankName',
      'bankCountry',
      'bankCity',
      'bankLine1',
      'bankLine2',
      'bankDistrict',
    ]
      .map(id => [id, document.getElementById(id).value]));

    console.log('Link bank account form data', formData);

    submitForm(formData);
  };

  const extractCountry = (iban) => {
    const country = iban.slice(0, 2).toUpperCase();

    if (country) {
      setBankCountry(country);
      setBeneficiaryCountry(country);
    }
  };

  const onBankCountryChange = (country) => {
    setBankCountry(country);
  };

  const onBeneficiaryCountryChange = (country) => {
    setBeneficiaryCountry(country);
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <Input id={'iban'} onChange={extractCountry} label={'IBAN'} />
      <Input id={'accountNumber'} label={'account number (required if no IBAN)'} />
      <Input id={'routingNumber'} label={'routing number (required if no IBAN)'} />
      <Input id={'beneficiaryName'} label={'Beneficiary name'} />
      <Input id={'beneficiaryCountry'}
             value={beneficiaryCountry}
             onChange={onBeneficiaryCountryChange}
             label={'Beneficiary Country code (e.g. US)'} />
      <Input id={'beneficiaryPostalCode'} label={'Beneficiary postal code'} />
      <Input id={'beneficiaryCity'} label={'Beneficiary city'} />
      <Input id={'beneficiaryLine1'} label={'Beneficiary address line 1'} />
      <Input id={'beneficiaryLine2'} label={'Beneficiary address line 2'} />
      <Input id={'beneficiaryDistrict'} label={'Beneficiary District/State'} />
      <Input id={'bankName'} label={'bank name'} />
      <Input id={'bankCountry'}
             value={bankCountry}
             onChange={onBankCountryChange}
             label={'Bank Country code (e.g. US)'} />
      <Input id={'bankCity'} label={'Bank City'} />
      <Input id={'bankLine1'} label={'Bank Address line 1'} />
      <Input id={'bankLine2'} label={'Bank Address line 2'} />
      <Input id={'bankDistrict'} label={'Bank District/State'} />
      <input type={'submit'} value={'Link bank account'} />
    </form>
  </>;
};