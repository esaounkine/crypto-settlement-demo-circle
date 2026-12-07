import { useEffect, useState } from 'react';
import { Group } from '../../components/group-container/Container.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { WebhookEvent } from '../../components/webhook-event/WebhookEvent.jsx';
import { getWebhookEvents } from '../../connectors/webhook-logger.js';
import { ViewStateStorageManager } from '../../services/StorageService.js';

const POLL_INTERVAL_MS = 5_000;

const viewStateStorageManager = new ViewStateStorageManager('webhook-events');

export const WebhookEvents = ({ circleConnector }) => {
  const [events, setEvents] = useState([]);
  const [viewState, updateViewState] = viewStateStorageManager.useState();

  useEffect(() => {
    if (!viewState.polling) {
      return;
    }

    getEvents();
    const interval = setInterval(getEvents, POLL_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [viewState.polling]);

  // Looked up on every poll, so a subscription changed in the settings applies without a reload.
  const getEvents = async () => {
    const subscriptions = await circleConnector.getSubscriptions();
    const endpoint = subscriptions.find(s => s.enabled)?.endpoint;

    setEvents(endpoint ? await getWebhookEvents({ endpoint }) : []);
  };

  return <>
    <Group title={'Webhook events'}
           collapsed={viewState.collapsed}
           onToggle={collapsed => updateViewState({ collapsed })}
           controls={<ActionButton label={viewState.polling ? 'Stop polling' : 'Start polling'}
                                   icon={viewState.polling ? 'stop' : 'play'}
                                   primary={viewState.polling}
                                   onClick={() => updateViewState({ polling: !viewState.polling })} />}>
      {events.map(e =>
        <WebhookEvent key={`${e.body.notificationId}-${e.receivedAt}`} {...e} />)}
    </Group>
  </>;
};
