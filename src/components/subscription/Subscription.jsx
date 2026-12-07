import styles from './Subscription.module.css';
import { Input } from '../input/Input.jsx';

export const Subscription = ({ endpoint, enabled, notificationTypes }) => {
  return <>
    <div className={styles.Item}>
      <span className={styles.Endpoint}>{endpoint}</span>
      <span>{enabled ? 'Enabled' : 'Disabled'}</span>
      <span>{notificationTypes?.join(', ') ?? 'All events'}</span>
    </div>
  </>;
};

export const SubscriptionForm = ({ endpoint, notificationTypes, submitForm }) => {
  const onFormSubmit = (e) => {
    e.preventDefault();

    submitForm({ endpoint: document.getElementById('endpoint').value });
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <Input id={'endpoint'}
             label={'notification URL'}
             type={'url'}
             defaultValue={endpoint} />
      <Input id={'notification-types'} label={'events'}>
        <span id={'notification-types'}>{notificationTypes.join(', ')}</span>
      </Input>
      <input type={'submit'} value={'Confirm'} />
    </form>
  </>;
};
