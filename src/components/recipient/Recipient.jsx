import styles from './Recipient.module.css';
import { ChainSelect } from '../chain-select/ChainSelect.jsx';
import { ActionButton } from '../button/ActionButton.jsx';
import { keywordToPictFn } from '../../util/react-util.jsx';

export const Recipient = ({ id, address, status, chain, metadata, identity, onDelete }) => {
  const statusPict = keywordToPictFn({
    'active': 'check',
    'pending': 'hourglass-half',
    'inactive': 'times',
  });

  const identityTypePict = keywordToPictFn({
    'individual': 'user',
    'business': 'building',
  });

  return <>
    <div className={styles.Item}>
      <div className={styles.Col}>
        <div className={styles.Row}>
          <div>{statusPict(status)}</div>
          <div>
            {!metadata ? null :
              <div>{metadata.nickname} {metadata.email}</div>
            }
          </div>
        </div>
        <div className={styles.Row}>
          <div>
            {!identity ? null :
              <div>{identityTypePict(identity.type)} {identity.businessName ?? (`${identity.firstName} ${identity.lastName}`)}</div>
            }
          </div>
        </div>
        <div className={styles.Row}>
          <div>{address} / {chain}</div>
        </div>
      </div>
      <div className={styles.Controls}>
        <ActionButton label={'Delete'}
                      icon={'trash'}
                      onClick={() => onDelete({ id })} />
      </div>
    </div>
  </>;
};

export const AddRecipientForm = ({ submitForm }) => {
  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(['address', 'chain', 'nickname', 'email', 'firstName', 'lastName', 'businessName']
      .map(id => [id, document.getElementById(id).value]));

    console.log('Recipient form data', formData);

    submitForm(formData);
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <input type={'text'} id={'address'} placeholder={'address'} />
      <ChainSelect id={'chain'} />
      <input type={'text'} id={'nickname'} placeholder={'nickname'} />
      <input type={'text'} id={'email'} placeholder={'email'} />
      <input type={'text'} id={'firstName'} placeholder={'first name'} />
      <input type={'text'} id={'lastName'} placeholder={'last name'} />
      <input type={'text'} id={'businessName'} placeholder={'business name'} />
      <input type={'submit'} value={'Submit'} />
    </form>
  </>;
};