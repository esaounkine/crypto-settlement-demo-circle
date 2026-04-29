import styles from './Transfer.module.css';
import { AddRecipientForm, Recipient } from '../../components/recipient/Recipient.jsx';
import { useState } from 'react';

export const Transfer = ({ circleConnector }) => {
  const [recipients, setRecipients] = useState([]);
  const [showAddRecipientForm, setShowAddRecipientForm] = useState(false);

  const getRecipientAddresses = async () => {
    const res = await circleConnector.getRecipientAddresses();

    setRecipients(res);
  };

  const createRecipientAddress = async (formData) => {
    await circleConnector.addRecipientAddress(formData);

    await getRecipientAddresses();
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
          <Recipient key={`recipient-${i}`} {...r}/>)}

      </div>

    </div>
  </>;
};