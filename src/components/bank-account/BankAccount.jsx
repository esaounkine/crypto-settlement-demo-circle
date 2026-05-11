import styles from './BankAccount.module.css';
import { useState } from 'react';
import { keywordToPictFn } from '../../util/react-util.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';

export const BankAccount = ({ id, description, createdAt, trackingRef, circleConnector }) => {
  const [isSendingWire, setSendingWire] = useState(false);
  const [instructions, setInstructions] = useState(null);
  const [depositAmount, setDepositAmount] = useState(0);
  const [mockWire, setMockWire] = useState(null);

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

  const mockWireStatusPict = keywordToPictFn({
    'complete': 'check',
    'pending': 'hourglass-half',
    'failed': 'times',
  });

  return <>
    <div className={styles.Row}>
      <div>{id}</div>
      <div>/</div>
      <div>{description}</div>
      <div>/</div>
      <div>{createdAt}</div>
      <div>/</div>
      <div>{trackingRef}</div>
      <div>
        <a href={'#'} onClick={() => getDepositInstructions()}>Top up from this account</a>
      </div>
    </div>
    {!instructions ? null : <>
      <div className={styles.Col}>
        <h5>Wire Deposit Instructions</h5>
        <div>Beneficiary: {instructions.beneficiary.name}</div>
        <div>Bank name: {instructions.beneficiaryBank.name}</div>
        <div>BIC: {instructions.beneficiaryBank.swiftCode}</div>
        <div>Routing number: {instructions.beneficiaryBank.routingNumber}</div>
        <div>Account number: {instructions.beneficiaryBank.accountNumber}</div>
        <div>Currency: {instructions.beneficiaryBank.currency}</div>
      </div>
      <div className={styles.Col}>
        <h5>Mock deposit</h5>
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
          <div>{mockWireStatusPict(mockWire.status)}</div>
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
    </>}
  </>;
};