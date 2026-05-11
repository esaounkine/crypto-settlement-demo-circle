import styles from './Payin.module.css';
import { Dropdown } from '../dropdown/Dropdown.jsx';
import { ChainSelect } from '../chain-select/ChainSelect.jsx';
import { useEffect, useState } from 'react';
import { BlockchainAddress } from '../blockchain/BlockchainAddress.jsx';

export const Payin = ({ circleConnector, ...t }) => {
  const [details, setDetails] = useState(t);

  useEffect(() => {
    if (!details.paymentMethods?.[0]?.address) {
      console.log('Payin address is missing - getting details for payin', t.id);

      getDetails(t.id);
    }
  }, []);

  const getDetails = async (id) => {
    const res = await circleConnector.getPayinDetails({ id });

    setDetails(res);
  };

  return <>
    <div className={styles.Container}>
      <div>{t.id}</div>
      <div>
        <BlockchainAddress {...details.paymentMethods[0]} />
      </div>
      <div>Paid: {t.amountPaid.amount} {t.amountPaid.currency}</div>
      <div>Refunded: {t.amountRefunded.amount} {t.amountRefunded.currency}</div>
    </div>
  </>;
};

export const CreatePayinForm = ({ submitForm }) => {
  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(['settlementCurrency', 'currency', 'chain']
      .map(id => [id, document.getElementById(id).value]));

    console.log('Payin form data', formData);

    submitForm(formData);
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <Dropdown id={'currency'} values={['USD', 'EUR']} />
      <Dropdown id={'settlementCurrency'} values={['USD', 'EUR']} />
      <ChainSelect id={'chain'} />
      <input type={'submit'} value={'Submit'} />
    </form>
  </>;
};