import styles from './Recipient.module.css';

export const Recipient = ({ addressTag, address, chain, currency, description, status }) => {
  return <>
    <div className={styles.Container}>
      <div>{addressTag}</div>
      <div>{address} / {chain}</div>
      <div>{currency}</div>
      <div>{description}</div>
      <div>{status}</div>
    </div>
  </>;
};

export const AddRecipientForm = ({ submitForm }) => {
  const onFormSubmit = async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(['addressTag', 'address', 'chain', 'currency', 'description']
      .map(id => [id, document.getElementById(id).value]));

    console.log('Recipient form data', formData);

    submitForm(formData);
  };

  return <>
    <form onSubmit={onFormSubmit}>
      <input type={'text'} id={'addressTag'} placeholder={'addressTag'}/>
      <input type={'text'} id={'address'} placeholder={'address'}/>
      <input type={'text'} id={'chain'} placeholder={'chain'}/>
      <input type={'text'} id={'currency'} placeholder={'currency'}/>
      <input type={'text'} id={'description'} placeholder={'description'}/>
      <input type={'submit'} value={'Submit'}/>
    </form>
  </>;
};