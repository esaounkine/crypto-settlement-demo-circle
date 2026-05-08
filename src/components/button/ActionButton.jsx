import styles from './ActionButton.module.css';

export const ActionButton = ({ onClick, label, text, icon }) => {
  return <>
    <div onClick={onClick} className={styles.Button} title={label ?? text}>
      <i className={`fa fa-${icon}`} aria-hidden="true"></i>
      {text ? <span>{text}</span> : null}
    </div>
  </>;
};