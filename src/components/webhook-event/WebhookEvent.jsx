import styles from './WebhookEvent.module.css';
import { DateTime } from '../date/DateTime.jsx';

export const WebhookEvent = ({ receivedAt, body }) => {
  return <>
    <details className={styles.Item}>
      <summary className={styles.Summary}>
        <DateTime value={new Date(receivedAt).toISOString()} />
        <span>{body.notificationType}</span>
        <span>{body.notification?.id?.slice(0, 8)}</span>
        <span>{body.notification?.status}</span>
      </summary>
      <pre className={styles.Payload}>{JSON.stringify(body, null, 2)}</pre>
    </details>
  </>;
};
