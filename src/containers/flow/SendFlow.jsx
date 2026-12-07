import styles from './SendFlow.module.css';
import { useEffect, useState } from 'react';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { Group } from '../../components/group-container/Container.jsx';
import { CreatePayoutForm } from '../../components/payout/Payout.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';
import { indexBy } from '../../util/utils.js';
import { Tx } from '../../components/tx/Tx.jsx';
import { v4 as uuidv4 } from 'uuid';
import { ViewStateStorageManager } from '../../services/StorageService.js';

const viewStateStorageManager = new ViewStateStorageManager('send-flow');

export const SendFlow = ({ circleConnector, ledgerService, userId }) => {
  const [viewState, updateViewState] = viewStateStorageManager.useState();
  const [recipients, setRecipients] = useState([]);
  const [showNewPayoutForm, setShowNewPayoutForm] = useState(false);
  const [payouts, setPayouts] = useState([]);
  const [txs, setTxs] = useState([]);

  useEffect(() => {
    getRecipients();
    getPayouts();
    getTransactionsFromLedger();
  }, []);

  useEffect(() => {
    if (recipients.length && payouts.length) {
      refreshTransactions();
    }
  }, [recipients, payouts]);

  const refreshTransactions = async () => {
    await reconcilePayoutsWithLedger(payouts, recipients);
    getTransactionsFromLedger(payouts, recipients);
  }

  const recordTransactionInLedger = ({ amount, currency, chain, address }) => {
    const payload = {
      id: uuidv4(),
      target: {
        chain,
        address,
      },
      source: {
        type: 'customer',
        id: userId,
      },
      createdAt: new Date().toISOString(),
      amount: amount,
      currency: currency,
      status: 'pending',
    };

    ledgerService.insert(payload);

    console.info('Recorded transaction in ledger', payload);
  };

  const getTransactionsFromLedger = async (payouts, recipients) => {
    if (!payouts || !recipients) {
      payouts = await circleConnector.getPayouts({ cache: 'skip' });
      recipients = await circleConnector.getRecipientAddresses({ cache: 'skip' });
    }

    const records = ledgerService.getAll();

    const transactions = records
      .map(r => {
        const direction = r.source.type === 'customer' && r.source.id === userId
          ? 'out'
          : 'in';

        const payout = r.payoutId
          ? payouts.find(p => p.id === r.payoutId)
          : null;
        const counterpart = payout
          ? recipients.find(r => r.id === payout.destination.id)
          : null;

        return {
          ...r,
          direction,
          payout,
          counterpart,
        };
      });

    console.info('Fetched transactions from ledger', transactions);

    setTxs(transactions);

    return transactions;
  };

  const reconcilePayoutsWithLedger = async (_payouts, _recipients) => {
    const pending = ledgerService.getAll().filter(t => t.status === 'pending');
    const recipientsById = indexBy(_recipients, 'id');

    for (const p of pending) {
      const match = _payouts
        .filter(_p => _p.createDate >= p.createdAt)
        .find(payout => {
          const recipient = (recipientsById[payout.destination.id]);

          if (!recipient) {
            console.log(`No recipient found for payout ${payout.id}, skipping...`);
            return false;
          }

          return Number(payout.amount.amount).toString() === Number(p.amount).toString()
            && payout.amount.currency === p.currency
            && recipient.address === p.target.address
            && recipient.chain === p.target.chain;
        });

      if (match) {
        const matchDetails = await circleConnector.getPayout({
          payoutId: match.id
        }, { cache: 'skip' });

        ledgerService.update(p.id, {
          status: matchDetails.status,
          payoutId: match.id,
          txHash: matchDetails.externalRef,
        });
        console.info('Reconciled payout with ledger transaction', {
          payout: matchDetails, transaction: p,
        });
      } else {
        console.warn('No matching payout found for ledger transaction', p);
      }
    }
  };

  const getPayouts = async (options = {}) => {
    const res = await circleConnector.getPayouts(options);

    setPayouts(res);

    return res;
  };

  const getRecipients = async (options = {}) => {
    const res = await circleConnector.getRecipientAddresses(options);

    setRecipients(res);

    return res;
  };

  const toggleCreatePayoutForm = () => {
    setShowNewPayoutForm(!showNewPayoutForm);
  };

  const createPayout = async (formData) => {
    recordTransactionInLedger(formData);

    await circleConnector.createPayout(formData);

    toggleCreatePayoutForm();

    await getPayouts();
  };

  const shortenBlockchainAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const createRecipient = async ({ chain, address }) => {
    const newRecipient = await circleConnector.addRecipientAddress(
      {
        address,
        chain,
        nickname: `${chain}: ${shortenBlockchainAddress(address)}`,
        tag: `${chain}-${address}`,
      },
    );

    await getRecipients();

    return newRecipient;
  };

  return showNewPayoutForm
    ? <Dialog onClose={toggleCreatePayoutForm}
              title={'Create payout'}>
      <CreatePayoutForm recipients={recipients}
                        submitForm={createPayout}
                        onRecipientCreate={createRecipient} />
    </Dialog>
    : <>
      <div className={styles.Container}>
        <Group title={'Transactions'}
               collapsed={viewState.collapsed}
               onToggle={collapsed => updateViewState({ collapsed })}
               controls={<>
                 <ActionButton text={'Send payment'}
                               icon={'upload'}
                               onClick={toggleCreatePayoutForm} />
                 <ActionButton label={'Refresh'}
                               icon={'refresh'}
                               onClick={() => {
                                 getTransactionsFromLedger();
                                 getPayouts({ cache: 'skip' });
                               }} />
               </>}>
          {txs
            .toSorted((a, b) => a.createdAt > b.createdAt ? -1 : 1)
            .map((tx, i) =>
              <Tx key={`tx-${i}`} {...tx} />)}
        </Group>
      </div>
    </>;
};