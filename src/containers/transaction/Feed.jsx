import { useEffect, useState } from 'react';
import { CreatePayinForm, Payin } from '../../components/payin/Payin.jsx';
import { CreatePayoutForm, Payout } from '../../components/payout/Payout.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { GroupControls } from '../../components/group-container/Container.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';

export const Feed = ({ circleConnector }) => {
  const [payins, setPayins] = useState([]);
  const [showCreatePayinForm, setShowCreatePayinForm] = useState(false);
  const [payouts, setPayouts] = useState([]);
  const [showNewPayoutForm, setShowNewPayoutForm] = useState(false);
  const [recipients, setRecipients] = useState([]);

  useEffect(() => {
    refreshFeed();
  }, []);

  const refreshFeed = async (options = {}) => {
    getPayins(options);
    getPayouts(options);
    getRecipients(options);
  };

  const getPayins = async (options = {}) => {
    const res = await circleConnector.getPayins(options);

    setPayins(res);
  };

  const createPayin = async (formData) => {
    await circleConnector.createPayin(formData);

    toggleCreatePayinForm();

    await getPayins();
  };

  const getPayouts = async (options = {}) => {
    const res = await circleConnector.getPayouts(options);

    setPayouts(res);
  };

  const createPayout = async (formData) => {
    await circleConnector.createPayout(formData);

    toggleCreatePayoutForm();

    await getPayouts();
  };

  const getRecipients = async (options = {}) => {
    const res = await circleConnector.getRecipientAddresses(options);

    setRecipients(res);
  };

  const toggleCreatePayinForm = () => {
    setShowCreatePayinForm(!showCreatePayinForm);
  };

  const toggleCreatePayoutForm = () => {
    setShowNewPayoutForm(!showNewPayoutForm);
  };

  return showCreatePayinForm
    ? <Dialog onClose={toggleCreatePayinForm}
              title={'Create payment intent'}>
      <CreatePayinForm submitForm={createPayin} />
    </Dialog>
    : showNewPayoutForm
      ? <Dialog onClose={toggleCreatePayoutForm}
                title={'Create payout'}>
        <CreatePayoutForm recipients={recipients} submitForm={createPayout} />
      </Dialog>
      : <>
        <GroupControls>
          <ActionButton label={'Refresh feed'}
                        icon={'refresh'}
                        onClick={() => refreshFeed({ cache: 'skip' })} />
          <ActionButton text={'Receive payment'}
                        icon={'download'}
                        onClick={toggleCreatePayinForm} />
          <ActionButton text={'Send payment'}
                        icon={'upload'}
                        onClick={toggleCreatePayoutForm} />
        </GroupControls>

        {payouts.map((t, i) =>
          <Payout key={`payout-${i}`} {...t} />)}

        {payins.map((p, i) =>
          <Payin key={`payin-${i}`} circleConnector={circleConnector} {...p} />)}
      </>;
};