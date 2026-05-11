import styles from './SendFlow.module.css';
import { useEffect, useState } from 'react';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { Group } from '../../components/group-container/Container.jsx';
import { Deposit } from '../../components/deposit/Deposit.jsx';
import { TopUpDetails } from '../requisites/TopUpDetails.jsx';
import { Balance } from '../../components/balance/Balance.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';
import { CreatePayoutForm, Payout } from '../../components/payout/Payout.jsx';

export const SendFlow = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [showTopUpDetails, setShowTopUpDetails] = useState(false);
  const [recipients, setRecipients] = useState([]);
  const [showNewPayoutForm, setShowNewPayoutForm] = useState(false);
  const [payouts, setPayouts] = useState([]);

  useEffect(() => {
    getBalances();
    getDeposits();
    getRecipients();
    getPayouts();
  }, []);

  const getBalances = async (options = {}) => {
    const res = await circleConnector.getBalances(options);

    setBalances(res?.available);
  };

  const onBankDeposit = async () => {
    return getBalances();
  };

  const getDeposits = async (options = {}) => {
    const res = await circleConnector.getDeposits(options);

    setDeposits(res);
  };

  const toggleTopUp = () => {
    setShowTopUpDetails(!showTopUpDetails);
  };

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
    </Dialog> : <>
      <div className={styles.Container}>
        {!showTopUpDetails ? null
          : <Dialog onClose={toggleTopUp} title={'Top Up'}>
            <TopUpDetails circleConnector={circleConnector}
                          onBankDeposit={onBankDeposit} />
          </Dialog>
        }

        <Group title={'Deposits'}
               collapsed={true}
               controls={<>
                 <ActionButton label={'Refresh'}
                               icon={'refresh'}
                               onClick={() => getDeposits({ cache: 'skip' })} />
               </>}>

          {deposits.map((d, i) =>
            <Deposit key={`deposit-${i}`} {...d} />)}
        </Group>

        <Group title={'Balances'}
               collapsed={true}
               controls={<>
                 <ActionButton label={'Top up'}
                               icon={'plus'}
                               onClick={toggleTopUp} />
                 <ActionButton label={'Refresh'}
                               icon={'refresh'}
                               onClick={() => getBalances({ cache: 'skip' })} />
               </>}
               condensedView={<>
                 {balances.map((b, i) =>
                   <Balance key={`balance-${i}`} currency={b.currency} value={b.amount} />)}
               </>}
        >
          {balances.map((b, i) =>
            <Balance key={`balance-${i}`} currency={b.currency} value={b.amount} />)}
        </Group>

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