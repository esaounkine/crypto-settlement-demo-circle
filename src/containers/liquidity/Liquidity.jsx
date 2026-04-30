import { useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';
import { Wallet } from '../../components/wallet/Wallet.jsx';
import { BankAccount } from '../../components/bank-account/BankAccount.jsx';
import { Container, Group } from '../../components/group-container/Container.jsx';
import { Deposit } from '../../components/deposit/Deposit.jsx';

export const Liquidity = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [wallets, setWallets] = useState([]);
  const [bankAccounts, setBankAccounts] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);

  const getBalances = async () => {
    const res = await circleConnector.getBalances();

    setBalances(res.available);
  };

  const getWallets = async () => {
    const res = await circleConnector.getWallets();

    setWallets(res);
  };

  const getBankAccounts = async () => {
    const res = await circleConnector.getBankAccounts();

    setBankAccounts(res);
  };

  const onBankDeposit = async () => {
    return getBalances();
  };

  const getDeposits = async () => {
    const res = await circleConnector.getDeposits();

    setDeposits(res);
  };

  const getWithdrawals = async () => {
    const res = await circleConnector.getBusinessPayouts();

    setWithdrawals(res);
  };

  return (<>
    <Container title={'Liquidity'}>
      <Group title={'Balances'} controls={<>
        <a href={'#'} onClick={getBalances}>Refresh</a>
      </>}>
        {balances.map((b, i) =>
          <Balance key={`balance-${i}`} currency={b.currency} value={b.amount}/>)}
      </Group>

      <Group title={'Wallets'} controls={<>
        <a href={'https://faucet.circle.com/'}>Faucet</a>
        <a href={'#'} onClick={getWallets}>Refresh</a>
      </>}>
        {wallets.map((w, i) =>
          <Wallet key={`wallet-${i}`} chain={w.chain} currency={w.currency} address={w.address}/>)}
      </Group>

      <Group title={'Bank accounts'} controls={<>
        <a href={'#'} onClick={getBankAccounts}>Refresh</a>
      </>}>
        {bankAccounts.map((a, i) =>
          <BankAccount key={`account-${i}`} {...a} onDepositComplete={onBankDeposit}
                       circleConnector={circleConnector}/>)}
      </Group>

      <Group title={'Deposits'} controls={<>
        <a href={'#'} onClick={getDeposits}>Refresh</a>
      </>}>

        {deposits.map((d, i) =>
          <Deposit key={`deposit-${i}`} {...d}/>)}
      </Group>
    </Container>
  </>);
};