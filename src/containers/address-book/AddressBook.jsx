import { useEffect, useState } from 'react';
import { AddRecipientForm, Recipient } from '../../components/recipient/Recipient.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { GroupControls } from '../../components/group-container/Container.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';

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

    toggleAddRecipientForm();

    await getRecipientAddresses();
  };

  const deleteRecipient = async ({ id }) => {
    await circleConnector.deleteRecipient({ id });

    await getRecipientAddresses();
  };

  const toggleAddRecipientForm = () => {
    setShowAddRecipientForm(!showAddRecipientForm);
  };

  return showAddRecipientForm
    ? <Dialog onClose={toggleAddRecipientForm}
              title={'Add recipient address'}>
      <AddRecipientForm submitForm={createRecipientAddress} />
    </Dialog>
    : <>
    <GroupControls anchor={'right'}>
      <ActionButton icon="plus"
                    label={'Add'}
                    onClick={toggleAddRecipientForm} />
      <ActionButton icon="refresh"
                    label={'Refresh'}
                    onClick={() => getRecipientAddresses({ cache: 'skip' })} />
    </GroupControls>

    {recipients.map((r, i) =>
      <Recipient key={`recipient-${i}`} onDelete={deleteRecipient} {...r} />)}

  </>;
};