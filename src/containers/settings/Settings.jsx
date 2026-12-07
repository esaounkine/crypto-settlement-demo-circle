import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { v5 as uuidv5 } from 'uuid';
import { Container, Group } from '../../components/group-container/Container.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';
import { Subscription, SubscriptionForm } from '../../components/subscription/Subscription.jsx';
import styles from './Settings.module.css';
import { Liquidity } from '../liquidity/Liquidity.jsx';

// Payment intent creation, payins into intents, payouts, and recipient review: the flows this demo tracks.
const NOTIFICATION_TYPES = ['mint.paymentIntents', 'mint.payments', 'mint.payout', 'mint.addressBookRecipients'];

export const Settings = ({ settings, updateSettings, circleConnector }) => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [showSubscriptionForm, setShowSubscriptionForm] = useState(false);

  useEffect(() => {
    getSubscriptions();
  }, []);

  const onApiKeyInput = (e) => {
    updateSettings({ circleApiKey: e.target.value });
  };

  const getSubscriptions = async (options = {}) => {
    const res = await circleConnector.getSubscriptions(options);

    setSubscriptions(res);
  };

  const liveSubscription = subscriptions.find(s => s.enabled);

  const toggleSubscriptionForm = () => {
    setShowSubscriptionForm(!showSubscriptionForm);
  };

  // A suffix derived from the API key gives each Circle account its own URL, the same
  // on every click, so the logger output tells the banks apart.
  const webhookUrlForApiKey = () =>
    `${import.meta.env.VITE_CIRCLE_WEBHOOK_URL}/${uuidv5(settings.circleApiKey ?? '', uuidv5.URL)}`;

  const subscribe = async ({ endpoint }) => {
    toggleSubscriptionForm();

    if (liveSubscription) {
      await circleConnector.deleteSubscription({ id: liveSubscription.id });
    }

    const res = await circleConnector.createSubscription({
      endpoint,
      notificationTypes: NOTIFICATION_TYPES,
    });

    if (res) {
      toast.success('Webhook subscription created');
    } else {
      toast.error('Webhook subscription failed');
    }

    await getSubscriptions();
  };

  return showSubscriptionForm
    ? <Dialog onClose={toggleSubscriptionForm} title={'Webhook subscription'}>
      <SubscriptionForm endpoint={liveSubscription?.endpoint ?? webhookUrlForApiKey()}
                        notificationTypes={NOTIFICATION_TYPES}
                        submitForm={subscribe} />
    </Dialog>
    : <>
      <Container title={'Settings'}>
        <Group title={'Circle API'}>
          <form className={styles.Container}>
            <label htmlFor={'circle-api-key'}>Circle Sandbox API Key</label>
            <input id={'circle-api-key'}
                   type={'text'}
                   placeholder={'Enter API Key'}
                   onChange={onApiKeyInput}
                   value={settings.circleApiKey ?? ''}
            />
          </form>
        </Group>
        <Group title={'Webhooks'}
               expandable={false}
               controls={<>
                 <ActionButton label={'Webhook subscription'}
                               icon={'bell'}
                               primary={Boolean(liveSubscription)}
                               onClick={toggleSubscriptionForm} />
                 <ActionButton label={'Refresh'}
                               icon={'refresh'}
                               onClick={() => getSubscriptions({ cache: 'skip' })} />
               </>}>
          {subscriptions.map(s =>
            <Subscription key={s.id} {...s} />)}
        </Group>
      </Container>
      <Liquidity circleConnector={circleConnector} />
    </>;
};
