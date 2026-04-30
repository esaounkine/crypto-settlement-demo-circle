import { useState } from 'react';
import { Balance } from '../../components/balance/Balance.jsx';
import { Wallet } from '../../components/wallet/Wallet.jsx';
import { BankAccount } from '../../components/bank-account/BankAccount.jsx';
import { Container, Group } from '../../components/group-container/Container.jsx';

export const Liquidity = ({ circleConnector }) => {
  const [balances, setBalances] = useState([]);
  const [wallets, setWallets] = useState([]);
  const [bankAccounts, setBankAccounts] = useState([]);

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

    </Container>
  </>);
};