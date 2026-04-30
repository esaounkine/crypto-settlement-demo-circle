import styles from './BankAccount.module.css';
import { useState } from 'react';

export const BankAccount = ({ id, description, createdAt, trackingRef, circleConnector }) => {
  const [isSendingWire, setSendingWire] = useState(false);
  const [instructions, setInstructions] = useState(null);
  const [depositAmount, setDepositAmount] = useState(0);
  const [mockWire, setMockWire] = useState(null);

  const getDepositInstructions = async () => {
    const res = await circleConnector.getWireInstructions({
      bankAccountId: id,
      currency: 'USD'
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
      currency
    });

    setMockWire(res);
    setSendingWire(false);

    if (res.status === 'pending') {
      console.warn('The sandbox environment processes mock wire deposits in batches. A mock wire may take up to 15 minutes to complete.');
    }
  };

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
        <a href={'#'} onClick={() => getDepositInstructions()}>Wire instructions</a>
      </div>
    </div>
    {!instructions ? null : <>
      <div className={styles.Row}>
        <div>{instructions.beneficiary.name}</div>
        <div>/</div>
        <div>{instructions.beneficiaryBank.name}</div>
        <div>/</div>
        <div>{instructions.beneficiaryBank.swiftCode}</div>
        <div>/</div>
        <div>{instructions.beneficiaryBank.routingNumber}</div>
        <div>/</div>
        <div>{instructions.beneficiaryBank.accountNumber}</div>
        <div>/</div>
        <div>{instructions.beneficiaryBank.currency}</div>
        <div>
          <input type={'text'} placeholder={'Amount'} onChange={(e) => setDepositAmount(e.target.value)}
                 value={depositAmount}/>
          <a href={'#'} onClick={() => depositViaWire({
            currency: instructions.beneficiaryBank.currency,
            accountNumber: instructions.beneficiaryBank.accountNumber,
            trackingRef: trackingRef,
            amount: depositAmount
          })}>Wire</a>
        </div>
      </div>
    </>}
    {!mockWire ? null : <>
      <div className={styles.Row}>
        <div>{mockWire.status}</div>
        <div>{mockWire.amount.amount} {mockWire.amount.currency}</div>
        <div>{mockWire.trackingRef}</div>
      </div>
      <div className={styles.Row}>
        <div
          className={styles.Note}>{'The sandbox environment processes mock wire deposits in batches. A mock wire may take up to 15 minutes to complete.'}</div>
      </div>
    </>}
  </>;
};