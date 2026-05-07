import { AddRecipientForm, Recipient } from '../../components/recipient/Recipient.jsx';
import { useState, useEffect } from 'react';
import { CreatePayoutForm, Payout } from '../../components/payout/Payout.jsx';
import { Container, Group } from '../../components/group-container/Container.jsx';

export const Transfers = ({ circleConnector }) => {
  const [recipients, setRecipients] = useState([]);
  const [showAddRecipientForm, setShowAddRecipientForm] = useState(false);
  const [payouts, setPayouts] = useState([]);
  const [showNewPayoutForm, setShowNewPayoutForm] = useState(false);

  useEffect(() => {
    getRecipientAddresses();
    getPayouts();
  }, []);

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
    <Container title={'Transfers'}>
      <Group title={'Recipients'} controls={<>
        <a href={'#'} onClick={() => setShowAddRecipientForm(!showAddRecipientForm)}>Add</a>
        <a href={'#'} onClick={getRecipientAddresses}>Refresh</a>
      </>}>

        {!showAddRecipientForm ? null : <AddRecipientForm submitForm={createRecipientAddress}/>}

        {recipients.map((r, i) =>
          <Recipient key={`recipient-${i}`} onDelete={deleteRecipient} {...r}/>)}

      </Group>

      <Group title={'Payouts'} controls={<>
        <a href={'#'} onClick={() => setShowNewPayoutForm(!showNewPayoutForm)}>New</a>
        <a href={'#'} onClick={getPayouts}>Refresh</a>
      </>}>

        {!showNewPayoutForm ? null : <CreatePayoutForm recipients={recipients} submitForm={createPayout}/>}

        {payouts.map((t, i) =>
          <Payout key={`transfer-${i}`} {...t}/>)}

      </Group>

    </Container>
  </>;
};