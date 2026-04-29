import styles from './Transfers.module.css';
import { AddRecipientForm, Recipient } from '../../components/recipient/Recipient.jsx';
import { useState } from 'react';
import { CreateTransferForm, Transfer } from '../../components/transfer/Transfer.jsx';

export const Transfers = ({ circleConnector }) => {
  const [recipients, setRecipients] = useState([]);
  const [showAddRecipientForm, setShowAddRecipientForm] = useState(false);
  const [transfers, setTransfers] = useState([]);
  const [showNewTransferForm, setShowNewTransferForm] = useState(false);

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

  const getTransfers = async () => {
    const res = await circleConnector.getTransfers();

    setTransfers(res);
  };

  const createTransfer = async (formData) => {
    await circleConnector.createTransfer(formData);

    await getTransfers();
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
        <div className={styles.Subtitle}>Transfers</div>
        <div className={styles.GroupControls}>
          <a href={'#'} onClick={() => setShowNewTransferForm(!showNewTransferForm)}>New</a>
          <a href={'#'} onClick={getTransfers}>Refresh</a>
        </div>

        {!showNewTransferForm ? null : <CreateTransferForm recipients={recipients} submitForm={createTransfer}/>}

        {transfers.map((t, i) =>
          <Transfer key={`transfer-${i}`} {...t}/>)}

      </div>

    </div>
  </>;
};