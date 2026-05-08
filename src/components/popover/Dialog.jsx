import styles from './Dialog.module.css';
import { ActionButton } from '../button/ActionButton.jsx';

export const Dialog = ({ title, children, onClose }) => {
  return <>
    <div className={styles.DialogBackdrop} onClick={onClose} />
    <div className={styles.Dialog}>
      <div className={styles.Header}>
        <div className={styles.Title}>{title}</div>
        <ActionButton label={'Close'}
                      icon={'times'}
                      onClick={onClose} />
      </div>
      {children}
    </div>
  </>;
};