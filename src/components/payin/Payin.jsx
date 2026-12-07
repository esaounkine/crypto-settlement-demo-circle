import styles from './Payin.module.css';
import { Dropdown } from '../dropdown/Dropdown.jsx';
import { ChainSelect } from '../chain-select/ChainSelect.jsx';
import { useEffect, useState } from 'react';
import { BlockchainAddress } from '../blockchain/BlockchainAddress.jsx';
// import { ActionButton } from '../button/ActionButton.jsx';
// import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';
import { classes } from '../../util/utils.js';
import { Input } from '../input/Input.jsx';

export const Payin = ({ circleConnector, onDelete, ...t }) => {
  const [details, setDetails] = useState(t);

  useEffect(() => {
    console.log('Paying details', details);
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
    <div className={classes(styles.Item, t.isExpired ? styles.Inactive : null)}>
      <div className={styles.Col}>
        <div className={styles.Row}>
          <BlockchainAddress {...details.paymentMethods[0]}
                             enabled={!t.isExpired}
                             showQrCode={true} />
        </div>
        {/*<div className={styles.Row}>*/}
        {/*  <span>Paid:</span>*/}
        {/*  <CurrencyAmount {...t.amountPaid} />*/}
        {/*</div>*/}
        {/*<div className={styles.Row}>*/}
        {/*  <span>Refunded:</span>*/}
        {/*  <CurrencyAmount {...t.amountRefunded} />*/}
        {/*</div>*/}
      </div>
      {/*<div className={styles.Controls}>*/}
      {/*  {isExpired ? null*/}
      {/*    : <ActionButton label={'Delete'}*/}
      {/*                    icon={'trash'}*/}
      {/*                    onClick={() => onDelete({ id: t.id })} />}*/}
      {/*</div>*/}
    </div>
  </>;
};

export const CreatePayinForm = ({ excludeChains, submitForm }) => {
  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(['settlementCurrency', 'currency', 'chain']
      .map(id => [id, document.getElementById(id).value]));

    console.log('Payin form data', formData);

    submitForm(formData);
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <Input id={'settlementCurrency'} label={'Settlement currency'}>
        <Dropdown id={'settlementCurrency'} values={['USD', 'EUR']} />
      </Input>
      <Input id={'currency'} label={'Currency'}>
        <Dropdown id={'currency'} values={['USD', 'EUR']} />
      </Input>
      <Input id={'chain'} label={'Chain'}>
        <ChainSelect excludeChains={excludeChains} id={'chain'} />
      </Input>
      <input type={'submit'} value={'Submit'} />
    </form>
  </>;
};