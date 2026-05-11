import styles from './BlockchainAddress.module.css';
import { Clipboard } from '../clipboard/Clipboard.jsx';


export const BlockchainAddress = ({ chain, address, enabled = true }) => {
  return <>
    <div className={styles.AddressBox}>
      <div className={styles.Chain}>{chain}</div>
      <div className={styles.AddressValue}>{address}</div>
      {!enabled ? null
        : <Clipboard text={address} />}
    </div>
  </>;
};