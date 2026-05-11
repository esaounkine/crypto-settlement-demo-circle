import styles from './BlockchainAddress.module.css';
import { Clipboard } from '../clipboard/Clipboard.jsx';


export const BlockchainAddress = ({ chain, address }) => {
  return <>
    <div className={styles.AddressBox}>
      <div className={styles.Chain}>{chain}</div>
      <div className={styles.AddressValue}>{address}</div>
      <Clipboard text={address} />
    </div>
  </>;
};