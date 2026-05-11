import styles from './Recipient.module.css';
import { ChainSelect } from '../chain-select/ChainSelect.jsx';
import { ActionButton } from '../button/ActionButton.jsx';
import { keywordToPictFn } from '../../util/react-util.jsx';
import { Input } from '../input/Input.jsx';
import { BlockchainAddress } from '../blockchain/BlockchainAddress.jsx';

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
              <div>{metadata.nickname} · {metadata.email}</div>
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
          <BlockchainAddress address={address} chain={chain} />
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
      <Input id={'address'} label={'address'} />
      <Input id={'chain'} label={'chain'}>
        <ChainSelect id={'chain'} />
      </Input>
      <Input id={'nickname'} label={'nickname'} />
      <Input id={'email'} label={'email'} />
      <Input id={'firstName'} label={'first name'} />
      <Input id={'lastName'} label={'last name'} />
      <Input id={'businessName'} label={'business name'} />
      <input type={'submit'} value={'Submit'} />
    </form>
  </>;
};