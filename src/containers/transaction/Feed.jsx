import { useEffect, useState } from 'react';
import { CreatePayinForm, Payin } from '../../components/payin/Payin.jsx';
import { CreatePayoutForm, Payout } from '../../components/payout/Payout.jsx';

export const Feed = ({ circleConnector }) => {
  const [payins, setPayins] = useState([]);
  const [showCreatePayingForm, setShowCreatePayinForm] = useState(false);
  const [payouts, setPayouts] = useState([]);
  const [showNewPayoutForm, setShowNewPayoutForm] = useState(false);
  const [recipients, setRecipients] = useState([]);

  useEffect(() => {
    refreshFeed();
  }, []);

  const refreshFeed = async () => {
    getPayins();
    getPayouts();
    getRecipients();
  };

  const getPayins = async () => {
    const res = await circleConnector.getPayins();

    setPayins(res);
  };

  const createPayin = async (formData) => {
    await circleConnector.createPayin(formData);

    await getPayins();
  };

  const getPayouts = async () => {
    const res = await circleConnector.getPayouts();

    setPayouts(res);
  };

  const createPayout = async (formData) => {
    await circleConnector.createPayout(formData);

    await getPayouts();
  };

  const getRecipients = async () => {
    const res = await circleConnector.getRecipientAddresses();

    setRecipients(res);
  };

  return <>
    <div>
      <a href={'#'} onClick={getPayins}>Refresh feed</a>
    </div>
    <div>
      <a href={'#'}
         onClick={() => setShowCreatePayinForm(!showCreatePayingForm)}>
        New payment intent
      </a>
    </div>
    <div>
      <a href={'#'} onClick={() => setShowNewPayoutForm(!showNewPayoutForm)}>
        New payout
      </a>
    </div>

    {!showCreatePayingForm ? null
      : <CreatePayinForm submitForm={createPayin} />}
    {!showNewPayoutForm ? null
      : <CreatePayoutForm recipients={recipients} submitForm={createPayout} />}

    {payouts.map((t, i) =>
      <Payout key={`payout-${i}`} {...t} />)}

    {payins.map((p, i) =>
      <Payin key={`payin-${i}`} circleConnector={circleConnector} {...p} />)}
  </>;
};