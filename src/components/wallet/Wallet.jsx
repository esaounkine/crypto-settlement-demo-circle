import styles from './Wallet.module.css';
import { ChainSelect } from '../chain-select/ChainSelect.jsx';
import { Dropdown } from '../dropdown/Dropdown.jsx';

export const Wallet = ({ chain, currency, address }) => {
  return <>
    <div className={styles.Container}>
      <div>{chain}</div>
      <div>{currency}</div>
      <div>{address}</div>
    </div>
  </>;
};

export const CreateWalletForm = ({ submitForm }) => {
  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(['chain', 'currency']
      .map(id => [id, document.getElementById(id).value]));

    console.log('Wallet form data', formData);

    submitForm(formData);
  };

  return <>
    <div className={'form-title'}>Create wallet</div>
    <form onSubmit={onFormSubmit}>
      <ChainSelect id={'chain'} />
      <Dropdown id={'currency'} values={['USD', 'EUR']} />
      <input type={'submit'} value={'Submit'} />
    </form>
  </>;
};