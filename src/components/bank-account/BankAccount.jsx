import styles from './BankAccount.module.css';
import { useEffect, useState } from 'react';
import { statusPict } from '../../util/react-util.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';
import { DateTime } from '../date/DateTime.jsx';
import { classes } from '../../util/utils.js';
import { CountryIndicator } from '../country-indicator/CountryIndicator.jsx';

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

      <div className={styles.Row}>
        <input type={'number'} placeholder={'Amount'}
               onChange={(e) => setDepositAmount(e.target.value)}
               value={depositAmount}
               className={styles.InputAmount}
        />
        <button onClick={mockDeposit}>Wire</button>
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