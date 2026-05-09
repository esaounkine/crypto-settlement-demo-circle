import { useEffect, useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';
import { Container, Group } from '../../components/group-container/Container.jsx';
import { AddWithdrawalForm, Withdrawal } from '../../components/withdrawal/Withdrawal.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';

export const Liquidity = ({ circleConnector }) => {
  const [withdrawals, setWithdrawals] = useState([]);
  const [showAddWithdrawalForm, setShowAddWithdrawalForm] = useState(false);

  useEffect(() => {
    getWithdrawals();
  }, []);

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