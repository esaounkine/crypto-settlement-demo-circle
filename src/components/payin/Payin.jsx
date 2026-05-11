import styles from './Payin.module.css';
import { Dropdown } from '../dropdown/Dropdown.jsx';
import { ChainSelect } from '../chain-select/ChainSelect.jsx';
import { useEffect, useState } from 'react';
import { BlockchainAddress } from '../blockchain/BlockchainAddress.jsx';
import { ActionButton } from '../button/ActionButton.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';
import { classes } from '../../util/utils.js';

export const Payin = ({ circleConnector, onDelete, ...t }) => {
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

  const lastStatus = t.timeline.reduce((a, b) => a.time > b.time ? a : b, t.timeline[0]);
  const isExpired = lastStatus?.status === 'expired';

  return <>
    <div className={classes(styles.Item, isExpired ? styles.Inactive : null)}>
      <div className={styles.Col}>
        {/*<div>{t.id}</div>*/}
        <div className={styles.Row}>
          <BlockchainAddress {...details.paymentMethods[0]} enabled={!isExpired} />
        </div>
        <div className={styles.Row}>
          <span>Paid:</span>
          <CurrencyAmount {...t.amountPaid} />
        </div>
        <div className={styles.Row}>
          <span>Refunded:</span>
          <CurrencyAmount {...t.amountRefunded} />
        </div>
      </div>
      <div className={styles.Controls}>
        {isExpired ? null
          : <ActionButton label={'Delete'}
                          icon={'trash'}
                          onClick={() => onDelete({ id: t.id })} />}
      </div>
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