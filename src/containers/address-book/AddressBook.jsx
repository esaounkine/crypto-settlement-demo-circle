import { useEffect, useState } from 'react';
import { Group } from '../../components/group-container/Container.jsx';
import { AddRecipientForm, Recipient } from '../../components/recipient/Recipient.jsx';

export const AddressBook = ({ circleConnector }) => {
  const [recipients, setRecipients] = useState([]);
  const [showAddRecipientForm, setShowAddRecipientForm] = useState(false);

  useEffect(() => {
    getRecipientAddresses();
  }, []);

  const getRecipientAddresses = async (options = {}) => {
    const res = await circleConnector.getRecipientAddresses(options);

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

  return <>
    <Group title={'Recipients'} controls={<>
      <a href={'#'} onClick={() => setShowAddRecipientForm(!showAddRecipientForm)}>Add</a>
      <a href={'#'} onClick={() => getRecipientAddresses({ cache: 'skip' })}>Refresh</a>
    </>}>

      {!showAddRecipientForm ? null
        : <AddRecipientForm submitForm={createRecipientAddress} />}

      {recipients.map((r, i) =>
        <Recipient key={`recipient-${i}`} onDelete={deleteRecipient} {...r} />)}

    </Group>
  </>;
};