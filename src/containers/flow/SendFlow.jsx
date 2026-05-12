import styles from './SendFlow.module.css';
import { useEffect, useState } from 'react';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { Group } from '../../components/group-container/Container.jsx';
import { CreatePayoutForm, Payout } from '../../components/payout/Payout.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';

export const SendFlow = ({ circleConnector }) => {
  const [recipients, setRecipients] = useState([]);
  const [showNewPayoutForm, setShowNewPayoutForm] = useState(false);
  const [payouts, setPayouts] = useState([]);

  useEffect(() => {
    getRecipients();
    getPayouts();
  }, []);

  const getPayouts = async (options = {}) => {
    const res = await circleConnector.getPayouts(options);

    setPayouts(res);
  };

  const getRecipients = async (options = {}) => {
    const res = await circleConnector.getRecipientAddresses(options);

    setRecipients(res);
  };

  const toggleCreatePayoutForm = () => {
    setShowNewPayoutForm(!showNewPayoutForm);
  };

  const createPayout = async (formData) => {
    await circleConnector.createPayout(formData);

    toggleCreatePayoutForm();

    await getPayouts();
  };

  return showNewPayoutForm
    ? <Dialog onClose={toggleCreatePayoutForm}
              title={'Create payout'}>
      <CreatePayoutForm recipients={recipients} submitForm={createPayout} />
    </Dialog>
    : <>
      <div className={styles.Container}>
        <Group title={'Payouts'}
               collapsed={false}
               controls={<>
                 <ActionButton text={'Send payment'}
                               icon={'upload'}
                               onClick={toggleCreatePayoutForm} />
                 <ActionButton label={'Refresh'}
                               icon={'refresh'}
                               onClick={() => getPayouts({ cache: 'skip' })} />
               </>}>


          {payouts.map((t, i) =>
            <Payout key={`payout-${i}`} recipients={recipients} {...t} />)}
        </Group>
      </div>
    </>;
};