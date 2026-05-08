import { Group } from '../../components/group-container/Container.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { BankAccount } from '../../components/bank-account/BankAccount.jsx';
import { CreateWalletForm, Wallet } from '../../components/wallet/Wallet.jsx';
import { useEffect, useState } from 'react';

export const TopUpDetails = ({ circleConnector, onBankDeposit }) => {
  const [wallets, setWallets] = useState([]);
  const [bankAccounts, setBankAccounts] = useState([]);
  const [showAddWalletForm, setShowAddWalletForm] = useState(false);

  useEffect(() => {
    getWallets();
    getBankAccounts();
  }, []);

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

  return <>
    <Group title={'Wallets'} controls={<>
      <a href={'https://faucet.circle.com/'}>Faucet</a>
      <ActionButton label={'Add'}
                    icon={'plus'}
                    onClick={() => setShowAddWalletForm(!showAddWalletForm)} />
      <ActionButton label={'Refresh'}
                    icon={'refresh'}
                    onClick={() => getWallets({ cache: 'skip' })} />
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
        <BankAccount key={`account-${i}`} {...a}
                     onDepositComplete={onBankDeposit}
                     circleConnector={circleConnector} />)}
    </Group>
  </>;
};