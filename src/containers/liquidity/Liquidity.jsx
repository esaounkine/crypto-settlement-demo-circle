import { useEffect, useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';
import { CreateWalletForm, Wallet } from '../../components/wallet/Wallet.jsx';
import { BankAccount } from '../../components/bank-account/BankAccount.jsx';
import { Container, Group } from '../../components/group-container/Container.jsx';
import { Deposit } from '../../components/deposit/Deposit.jsx';
import { AddWithdrawalForm, Withdrawal } from '../../components/withdrawal/Withdrawal.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';

export const Liquidity = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [wallets, setWallets] = useState([]);
  const [bankAccounts, setBankAccounts] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [showAddWithdrawalForm, setShowAddWithdrawalForm] = useState(false);
  const [showAddWalletForm, setShowAddWalletForm] = useState(false);

  useEffect(() => {
    getBalances();
    getWallets();
    getBankAccounts();
    getDeposits();
    getWithdrawals();
  }, []);

  const getBalances = async (options = {}) => {
    const res = await circleConnector.getBalances(options);

    setBalances(res?.available);
  };

  const getWallets = async (options = {}) => {
    const res = await circleConnector.getWallets(options);

    setWallets(res);
  };

  const addWallet = async (formData) => {
    await circleConnector.createWallet(formData);

    await getWallets();
  };

  const getBankAccounts = async (options = {}) => {
    const res = await circleConnector.getBankAccounts(options);

    setBankAccounts(res);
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

      <Group title={'Wallets'} controls={<>
        <a href={'https://faucet.circle.com/'}>Faucet</a>
        <ActionButton label={'Add'}
                      icon={'plus'}
                      onClick={() => setShowAddWalletForm(!showAddWalletForm)}/>
        <ActionButton label={'Refresh'}
                      icon={'refresh'}
                      onClick={() => getWallets({ cache: 'skip' })}/>
      </>}>

        {!showAddWalletForm ? null :
          <CreateWalletForm submitForm={addWallet} />}

        {wallets.map((w, i) =>
          <Wallet key={`wallet-${i}`}
                  chain={w.chain}
                  currency={w.currency}
                  address={w.address} />)}
      </Group>

      <Group title={'Bank accounts'} controls={<>
        <ActionButton label={'Refresh'}
                      icon={'refresh'}
                      onClick={() => getBankAccounts({ cache: 'skip' })} />
      </>}>
        {bankAccounts.map((a, i) =>
          <BankAccount key={`account-${i}`} {...a} onDepositComplete={onBankDeposit}
                       circleConnector={circleConnector} />)}
      </Group>

      <Group title={'Deposits'} controls={<>
        <ActionButton label={'Refresh'}
                      icon={'refresh'}
                      onClick={() => getDeposits({ cache: 'skip' })}/>
      </>}>

        {deposits.map((d, i) =>
          <Deposit key={`deposit-${i}`} {...d} />)}
      </Group>

      <Group title={'Withdrawals'} controls={<>
        <ActionButton label={'Add'}
                      icon={'plus'}
                      onClick={() => setShowAddWithdrawalForm(!showAddWithdrawalForm)}/>
        <ActionButton label={'Refresh'}
                      icon={'refresh'}
                      onClick={() => getWithdrawals({ cache: 'skip' })}/>
      </>}>

        {!showAddWithdrawalForm ? null
          : <AddWithdrawalForm
            submitForm={createWithdrawal}
            bankAccounts={bankAccounts} />}

        {withdrawals.map((d, i) =>
          <Withdrawal key={`withdrawal-${i}`} {...d} />)}
      </Group>
    </Container>
  </>);
};