import { Group } from '../../components/group-container/Container.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { BankAccount, LinkBankAccountForm } from '../../components/bank-account/BankAccount.jsx';
import { CreateWalletForm, Wallet } from '../../components/wallet/Wallet.jsx';
import { useEffect, useState } from 'react';
import { groupBy } from '../../util/utils.js';
import { Dialog } from '../../components/popover/Dialog.jsx';

export const TopUpDetails = ({ circleConnector, onBankDeposit }) => {
  const [wallets, setWallets] = useState([]);
  const [bankAccounts, setBankAccounts] = useState([]);
  const [showAddWalletForm, setShowAddWalletForm] = useState(false);
  const [showAddBankAccountFormForm, setShowAddBankAccountFormForm] = useState(false);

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

    toggleAddWalletForm();
  };

  const getBankAccounts = async (options = {}) => {
    const res = await circleConnector.getBankAccounts(options);

    setBankAccounts(res);
  };

  const toggleAddBankAccountForm = () => {
    setShowAddBankAccountFormForm(!showAddBankAccountFormForm);
  };

  const toggleAddWalletForm = () => {
    setShowAddWalletForm(!showAddWalletForm);
  };

  const linkBankAccount = async (formData) => {
    await circleConnector.linkBankAccount(formData);

    await getBankAccounts();

    toggleAddBankAccountForm();
  };

  const walletsByCurrency = groupBy(wallets, 'currency');

  return showAddWalletForm
    ? <Dialog title={'Create Wallet'}
              onClose={toggleAddWalletForm}>
      <CreateWalletForm submitForm={addWallet} />
    </Dialog>
    : showAddBankAccountFormForm
      ? <Dialog title={'Link Bank Account'}
                onClose={toggleAddBankAccountForm}>
        <LinkBankAccountForm circleConnector={circleConnector} submitForm={linkBankAccount} />
      </Dialog>
      : <>
        <Group title={'On-Chain'} collapsed={true} controls={<>
          <a href={'https://faucet.circle.com/'} target={'_blank'}>Faucet</a>
          <ActionButton label={'Add'}
                        icon={'plus'}
                        onClick={toggleAddWalletForm} />
          <ActionButton label={'Refresh'}
                        icon={'refresh'}
                        onClick={() => getWallets({ cache: 'skip' })} />
        </>}>
          {Object.entries(walletsByCurrency).map(([c, ws], i) => <>
            <section><h5>{c}</h5>
              {ws.map((w, i) =>
                <Wallet key={`wallet-${i}`}
                        chain={w.chain}
                        address={w.address} />)}
            </section>
          </>)}
        </Group>

        <Group title={'On-Ramp'} collapsed={true} controls={<>
          <ActionButton label={'Add'}
                        icon={'plus'}
                        onClick={toggleAddBankAccountForm} />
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