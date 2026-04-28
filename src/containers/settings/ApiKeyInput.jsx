import styles from './ApiKeyInput.module.css';

export const ApiKeyInput = ({ currentValue, onKeySet }) => {
  const onInput = (e) => {
    onKeySet(e.target.value);
  };

  return (<>
    <div className={styles.Container}>
      <input type={'text'} placeholder={'Enter API Key'} onChange={onInput} value={currentValue}/>
    </div>
  </>);
};