import styles from './Transfers.module.css';
import { AddRecipientForm, Recipient } from '../../components/recipient/Recipient.jsx';
import { useState } from 'react';
import { CreatePayoutForm, Payout } from '../../components/transfer/Payout.jsx';

export const Transfers = ({ circleConnector }) => {
  const [recipients, setRecipients] = useState([]);
  const [showAddRecipientForm, setShowAddRecipientForm] = useState(false);
  const [payouts, setPayouts] = useState([]);
  const [showNewPayoutForm, setShowNewPayoutForm] = useState(false);

  const getRecipientAddresses = async () => {
    const res = await circleConnector.getRecipientAddresses();

    setRecipients(res);
  };

  const createRecipientAddress = async (formData) => {
    await circleConnector.addRecipientAddress(formData);

    await getRecipientAddresses();
  };

  const deleteRecipient = async ({ id }) => {
    await circleConnector.deleteRecipient({ id });

    await getRecipientAddresses();
  };

  const getPayouts = async () => {
    const res = await circleConnector.getPayouts();

    setPayouts(res);
  };

  const createPayout = async (formData) => {
    await circleConnector.createPayout(formData);

    await getPayouts();
  };

  return <>
    <div className={styles.Container}>
      <div className={styles.Title}>Transfer</div>

      <div className={styles.Group}>
        <div className={styles.Subtitle}>Recipients</div>
        <div className={styles.GroupControls}>
          <a href={'#'} onClick={() => setShowAddRecipientForm(!showAddRecipientForm)}>Add</a>
          <a href={'#'} onClick={getRecipientAddresses}>Refresh</a>
        </div>

        {!showAddRecipientForm ? null : <AddRecipientForm submitForm={createRecipientAddress}/>}

        {recipients.map((r, i) =>
          <Recipient key={`recipient-${i}`} onDelete={deleteRecipient} {...r}/>)}

      </div>

      <div className={styles.Group}>
        <div className={styles.Subtitle}>Payouts</div>
        <div className={styles.GroupControls}>
          <a href={'#'} onClick={() => setShowNewPayoutForm(!showNewPayoutForm)}>New</a>
          <a href={'#'} onClick={getPayouts}>Refresh</a>
        </div>

        {!showNewPayoutForm ? null : <CreatePayoutForm recipients={recipients} submitForm={createPayout}/>}

        {payouts.map((t, i) =>
          <Payout key={`transfer-${i}`} {...t}/>)}

      </div>

    </div>
  </>;
};