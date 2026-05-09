import styles from './SendFlow.module.css';
import { useEffect, useState } from 'react';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { Group } from '../../components/group-container/Container.jsx';
import { Deposit } from '../../components/deposit/Deposit.jsx';
import { TopUpDetails } from '../requisites/TopUpDetails.jsx';
import { Balance } from '../../components/balance/Balance.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';

export const SendFlow = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [showTopUpDetails, setShowTopUpDetails] = useState(false);

  useEffect(() => {
    getBalances();
    getDeposits();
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

  return (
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
    </div>
  );
};