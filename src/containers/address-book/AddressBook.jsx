import { useEffect, useState } from 'react';
import { AddRecipientForm, Recipient } from '../../components/recipient/Recipient.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { GroupControls } from '../../components/group-container/Container.jsx';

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
    <GroupControls anchor={'right'}>
      <ActionButton icon="plus"
                    label={'Add'}
                    onClick={() => setShowAddRecipientForm(!showAddRecipientForm)} />
      <ActionButton icon="refresh"
                    label={'Refresh'}
                    onClick={() => getRecipientAddresses({ cache: 'skip' })} />
    </GroupControls>

    {!showAddRecipientForm ? null
      : <AddRecipientForm submitForm={createRecipientAddress} />}

    {recipients.map((r, i) =>
      <Recipient key={`recipient-${i}`} onDelete={deleteRecipient} {...r} />)}

  </>;
};