import { useEffect, useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';
import { Container, Group } from '../../components/group-container/Container.jsx';
import { Deposit } from '../../components/deposit/Deposit.jsx';
import { AddWithdrawalForm, Withdrawal } from '../../components/withdrawal/Withdrawal.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { TopUpDetails } from '../requisites/TopUpDetails.jsx';

export const Liquidity = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [showAddWithdrawalForm, setShowAddWithdrawalForm] = useState(false);
  const [showTopUpDetails, setShowTopUpDetails] = useState(false);

  useEffect(() => {
    getBalances();
    getDeposits();
    getWithdrawals();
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

  const getWithdrawals = async (options = {}) => {
    const res = await circleConnector.getBusinessPayouts(options);

    setWithdrawals(res);
  };

  const createWithdrawal = async (formData) => {
    await circleConnector.createBusinessPayout(formData);

    await getWithdrawals();
  };

  return (<>
    <Container title={'Liquidity'}>
      <Group title={'Balances'} controls={<>
        <ActionButton label={'Refresh'}
                      icon={'refresh'}
                      onClick={() => getBalances({ cache: 'skip' })} />
      </>}>
        {balances.map((b, i) =>
          <Balance key={`balance-${i}`} currency={b.currency} value={b.amount} />)}
      </Group>

      <Group title={'Deposits'} controls={<>
        <ActionButton text={'Top up details'}
                      icon={showTopUpDetails ? 'angle-up' : 'angle-down'}
                      onClick={() => setShowTopUpDetails(!showTopUpDetails)} />
        <ActionButton label={'Refresh'}
                      icon={'refresh'}
                      onClick={() => getDeposits({ cache: 'skip' })} />
      </>}>

        {!showTopUpDetails ? null
          : <TopUpDetails circleConnector={circleConnector}
                          onBankDeposit={onBankDeposit} />
        }

        {deposits.map((d, i) =>
          <Deposit key={`deposit-${i}`} {...d} />)}
      </Group>

      <Group title={'Withdrawals'} controls={<>
        <ActionButton label={'Add'}
                      icon={'plus'}
                      onClick={() => setShowAddWithdrawalForm(!showAddWithdrawalForm)} />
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
  </>);
};