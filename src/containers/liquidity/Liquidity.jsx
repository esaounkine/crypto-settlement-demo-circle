import { useEffect, useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';
import { Container, Group } from '../../components/group-container/Container.jsx';
import { AddWithdrawalForm, Withdrawal } from '../../components/withdrawal/Withdrawal.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';
import { TopUpDetails } from '../requisites/TopUpDetails.jsx';
import { Deposit } from '../../components/deposit/Deposit.jsx';

export const Liquidity = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [showTopUpDetails, setShowTopUpDetails] = useState(false);
  const [showAddWithdrawalForm, setShowAddWithdrawalForm] = useState(false);
  const [bankAccounts, setBankAccounts] = useState([]);

  useEffect(() => {
    getBalances();
    getDeposits();
    getWithdrawals();
    getBankAccounts();
  }, []);

  const getBalances = async (options = {}) => {
    const res = await circleConnector.getBalances(options);

    setBalances(res?.available);
  };

  const onBankDeposit = async () => {
    return getBalances();
  };

  const toggleTopUp = () => {
    setShowTopUpDetails(!showTopUpDetails);
  };

  const getDeposits = async (options = {}) => {
    const res = await circleConnector.getDeposits(options);

    setDeposits(res);
  };

  const getBankAccounts = async (options = {}) => {
    const res = await circleConnector.getBankAccounts(options);

    setBankAccounts(res);
  };

  const getWithdrawals = async (options = {}) => {
    const res = await circleConnector.getBusinessPayouts(options);

    setWithdrawals(res);
  };

  const createWithdrawal = async (formData) => {
    await circleConnector.createBusinessPayout(formData);

    await getWithdrawals();
  };

  const toggleAddWithdrawalForm = () => {
    setShowAddWithdrawalForm(!showAddWithdrawalForm);
  };

  return showTopUpDetails
    ? <Dialog onClose={toggleTopUp} title={'Top Up'}>
      <TopUpDetails circleConnector={circleConnector}
                    onBankDeposit={onBankDeposit} />
    </Dialog>
    : <>
      <Container title={'Liquidity'}>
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

        <Group title={'Withdrawals'}
               collapsed={true}
               controls={<>
                 {!bankAccounts?.length ? null
                   : <ActionButton label={'Add'}
                                   icon={'plus'}
                                   onClick={toggleAddWithdrawalForm} />}
                 <ActionButton label={'Refresh'}
                               icon={'refresh'}
                               onClick={() => getWithdrawals({ cache: 'skip' })} />
               </>}>

          {!showAddWithdrawalForm ? null
            : <AddWithdrawalForm submitForm={createWithdrawal}
                                 bankAccounts={bankAccounts} />}

          {withdrawals.map((d, i) =>
            <Withdrawal key={`withdrawal-${i}`} {...d} />)}
        </Group>
      </Container>
    </>;
};